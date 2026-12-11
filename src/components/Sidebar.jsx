
import { profile } from "../data";
import { SocialIcon } from "./Icons";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

export default function Sidebar({ active, canvas }) {
  return (
    <header className="side">
      <div className="side-main">
        <div className="side-copy">
          <h1 className="name"><a href="/">{profile.name}</a></h1>
          <p className="title">{profile.title}</p>
          <p className="tagline">{profile.tagline}</p>
          <nav className="nav" aria-label="Sections">
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? "active" : ""}>
                    <span className="nav-line" />
                    <span className="nav-text">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {canvas && <div className="header-canvas">{canvas}</div>}
      </div>

      <ul className="social" aria-label="Social media">
        {profile.social.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
              <SocialIcon name={s.icon} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
