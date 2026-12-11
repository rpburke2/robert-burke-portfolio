
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { About, Experience, Projects, Footer } from "./components/Sections";
import DevCanvas from "./components/DevCanvas";
import { Analytics } from "@vercel/analytics/react";

// Soft glow that follows the cursor
function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
}

// Highlights the nav link of the section currently in view
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  return active;
}

export default function App() {
  useSpotlight();

  const active = useActiveSection(["about", "experience", "projects"]);

  const [compactLayout, setCompactLayout] = useState(() =>
    window.matchMedia("(max-width: 1024px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1024px)");

    const handleChange = (e) => setCompactLayout(e.matches);

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>

      <div className="spotlight" aria-hidden="true" />

      <div className="layout">
        <Sidebar
          active={active}
          canvas={compactLayout ? <DevCanvas /> : null}
        />

        <main id="content">
          <About canvas={!compactLayout ? <DevCanvas /> : null} />
          <Experience />
          <Projects />
          <Footer />
        </main>
      </div>

      <Analytics />
    </>
  );
}
