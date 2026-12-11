import { useEffect, useRef } from "react";

// An original interactive illustration: a developer behind a laptop (</> on the lid),
// surrounded by a living dot field that fades into a softly wobbling blob.
// - The head tilts and the eyes track your cursor anywhere on the page (spring-driven).
// - Shoulders "type"; the developer blinks now and then.
// - Dots near the cursor swell and brighten. Click/tap: ripple, a little hop, code glyphs float up.
// - Idle? The look-target drifts on its own. Reduced motion: one still frame.

const SOFT = [203, 198, 223];
const ACCENT = [180, 187, 255];
const CORAL = [255, 138, 120];
const BG = "#262038";
const TAU = Math.PI * 2;
const GLYPHS = ["</>", "{ }", ";", "( )", "=>", "01", "#"];
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export default function DevCanvas() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, raf = 0, visible = true, last = performance.now(), time = 0;
    const s = {
      init: false, rect: null, cx: 0, cy: 0, tx: 0, ty: 0, lastMove: -99,
      head: 0, headV: 0, ex: 0, ey: 0, hy: 0, hv: 0,
      nextBlink: 2, blinkT: -1, ripples: [], parts: [],
    };

    function resize() {
      const r = box.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) { update(0); draw(); }
    }

    function update(dt) {
      const r = canvas.getBoundingClientRect();
      s.rect = r;
      const mx = r.left + r.width / 2, my = r.top + r.height / 2;
      if (!s.init) { s.cx = s.tx = mx + 180; s.cy = s.ty = my - 60; s.init = true; }
      time += dt;
      if (time - s.lastMove > 2.5) {
        s.tx = mx + Math.cos(time * 0.55) * 220;
        s.ty = my + Math.sin(time * 0.85) * 120 - 30;
      }
      const k = 1 - Math.exp(-dt * 9);
      s.cx += (s.tx - s.cx) * k;
      s.cy += (s.ty - s.cy) * k;

      const dx = s.cx - mx, dy = s.cy - my;
      const dist = Math.hypot(dx, dy) || 1;
      // head: underdamped spring
      s.headV += (90 * (clamp(dx / 500, -1, 1) * 0.3 - s.head) - 8 * s.headV) * dt;
      s.head += s.headV * dt;
      // eyes
      const mag = Math.min(dist / 250, 1) * 2;
      const e = Math.min(dt * 12, 1);
      s.ex += ((dx / dist) * mag - s.ex) * e;
      s.ey += ((dy / dist) * mag * 0.6 - s.ey) * e;
      // hop
      s.hv += (-120 * s.hy - 9 * s.hv) * dt;
      s.hy += s.hv * dt;
      // blink
      if (s.blinkT < 0 && time > s.nextBlink) s.blinkT = 0;
      if (s.blinkT >= 0) {
        s.blinkT += dt;
        if (s.blinkT > 0.15) { s.blinkT = -1; s.nextBlink = time + 2 + Math.random() * 3.5; }
      }
      s.ripples.forEach((p) => (p.age += dt));
      s.ripples = s.ripples.filter((p) => p.age < 2.4);
      s.parts.forEach((p) => { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; });
      s.parts = s.parts.filter((p) => p.age < 1.4);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const r = s.rect;
      const lx = s.cx - r.left, ly = s.cy - r.top;
      const ccx = w / 2, ccy = h / 2, u = w / 160;

      // dot field, faded into a wobbling blob and cleared around the figure
      const sp = 20, ox = (w % sp) / 2, oy = (h % sp) / 2, baseR = w * 0.47;
      for (let gx = ox; gx <= w; gx += sp) {
        for (let gy = oy; gy <= h; gy += sp) {
          const dx0 = gx - ccx, dy0 = gy - ccy;
          if (Math.abs(dx0) < 50 * u && dy0 > -47 * u && dy0 < 50 * u) continue;
          const ang = Math.atan2(dy0, dx0);
          const blob = baseR * (1 + 0.07 * Math.sin(3 * ang + time * 0.5) + 0.05 * Math.sin(5 * ang - time * 0.7));
          const fade = 1 - smooth(0.5, 1, Math.hypot(dx0, dy0) / blob);
          if (fade < 0.02) continue;
          let x = gx, y = gy, boost = 0;
          const dx = gx - lx, dy = gy - ly, d2 = dx * dx + dy * dy;
          const inf = Math.exp(-d2 / (2 * 90 * 90));
          if (inf > 0.003) {
            const d = Math.sqrt(d2) || 1;
            x += (dx / d) * inf * 14; y += (dy / d) * inf * 14; boost += inf;
          }
          for (const p of s.ripples) {
            const rx = gx - p.x, ry = gy - p.y, d = Math.hypot(rx, ry) || 1;
            const off = d - p.age * 260;
            const wv = Math.exp(-(off * off) / (2 * 30 * 30)) * Math.exp(-p.age * 1.4);
            if (wv > 0.003) { x += (rx / d) * wv * 12; y += (ry / d) * wv * 12; boost += wv * 1.2; }
          }
          const amb = Math.sin(gx * 0.02 + gy * 0.026 + time * 1.2) * 0.5 + 0.5;
          const radius = (1.2 + amb * 0.5 + boost * 2.2) * (0.55 + 0.45 * fade);
          const alpha = Math.min(0.3 + amb * 0.15 + boost * 0.55, 1) * fade;
          ctx.fillStyle = rgba(mix(SOFT, ACCENT, Math.min(boost, 1)), alpha);
          ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fill();
        }
      }

      // developer + laptop, drawn in unit space
      const bob = Math.sin(time * 9) * 0.45;
      ctx.save();
      ctx.translate(ccx, ccy + s.hy * u);
      ctx.scale(u, u);
      ctx.lineCap = "round"; ctx.lineJoin = "round";

      ctx.strokeStyle = rgba(SOFT, 0.95); ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-37, 34); ctx.lineTo(-36, 12 + bob); ctx.bezierCurveTo(-36, -3 + bob, -24, -8, -9, -9);
      ctx.moveTo(37, 34); ctx.lineTo(36, 12 - bob); ctx.bezierCurveTo(36, -3 - bob, 24, -8, 9, -9);
      ctx.moveTo(-5, -14); ctx.lineTo(-6, -9);
      ctx.moveTo(5, -14); ctx.lineTo(6, -9);
      ctx.stroke();

      // head
      ctx.save();
      ctx.translate(0, -13); ctx.rotate(s.head); ctx.translate(0, -13);
      ctx.fillStyle = BG; ctx.strokeStyle = rgba(ACCENT, 1); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = rgba(CORAL, 0.95); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 14.5, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      ctx.fillStyle = rgba(CORAL, 0.95);
      for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 14.6, 1, 2.6, 4.2, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = rgba(SOFT, 1); ctx.strokeStyle = rgba(SOFT, 1); ctx.lineWidth = 1.3;
      for (const sx of [-1, 1]) {
        const ex = sx * 4.6 + s.ex, ey = -0.5 + s.ey;
        ctx.beginPath();
        if (s.blinkT >= 0) { ctx.moveTo(ex - 1.7, ey); ctx.lineTo(ex + 1.7, ey); ctx.stroke(); }
        else { ctx.arc(ex, ey, 1.5, 0, TAU); ctx.fill(); }
      }
      ctx.strokeStyle = rgba(SOFT, 0.9);
      ctx.beginPath(); ctx.arc(s.ex * 0.6, 4 + s.ey * 0.4, 4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
      ctx.restore();

      // laptop lid (hides the lower body) with </> on the back
      rr(ctx, -34, 8, 68, 32, 4); ctx.fillStyle = BG; ctx.fill();
      ctx.strokeStyle = rgba(ACCENT, 1); ctx.lineWidth = 1.9; ctx.stroke();
      rr(ctx, -44, 41, 88, 4.5, 2.2);
      ctx.strokeStyle = rgba(SOFT, 0.9); ctx.lineWidth = 1.6; ctx.stroke();
      ctx.save();
      ctx.shadowColor = rgba(CORAL, 0.7); ctx.shadowBlur = 10;
      ctx.strokeStyle = rgba(CORAL, 1); ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-10, 17.5); ctx.lineTo(-16.5, 24); ctx.lineTo(-10, 30.5);
      ctx.moveTo(10, 17.5); ctx.lineTo(16.5, 24); ctx.lineTo(10, 30.5);
      ctx.moveTo(-3, 31); ctx.lineTo(3, 17);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      // floating code glyphs from clicks
      ctx.font = "600 13px 'Bricolage Grotesque', sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const p of s.parts) {
        ctx.fillStyle = rgba(ACCENT, 1 - p.age / 1.4);
        ctx.fillText(p.ch, p.x, p.y);
      }
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (visible) { update(dt); draw(); }
      raf = requestAnimationFrame(frame);
    }

    // The look-target follows the pointer anywhere on the page
    const onMove = (e) => { s.tx = e.clientX; s.ty = e.clientY; s.lastMove = time; };
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect();
      s.ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, age: 0 });
      s.hv = -32;
      for (let i = 0; i < 6; i++) {
        s.parts.push({
          x: w / 2 + (Math.random() - 0.5) * 50, y: h / 2 + 4,
          vx: (Math.random() - 0.5) * 50, vy: -(50 + Math.random() * 50),
          ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], age: 0,
        });
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(box);
    resize();

    let io;
    if (!reduce) {
      window.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerdown", onDown);
      io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
      io.observe(box);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io && io.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="playground" ref={boxRef}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive illustration: a developer at a laptop with a code logo on its lid. Their eyes follow your cursor, and clicking makes ripples and floating code symbols."
      />
    </div>
  );
}
