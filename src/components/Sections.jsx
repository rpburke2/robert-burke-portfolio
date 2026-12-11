import { about, skills, experience, projects, profile } from "../data";
import { Arrow } from "./Icons";

const Tags = ({ items }) => (
  <ul className="tags" aria-label="Technologies used">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

export function About({ canvas }) {
  return (
    <section id="about" aria-label="About me">
      <h2 className="section-title">About</h2>
      {canvas && <div className="about-canvas">{canvas}</div>}
      {about.map((p, i) => <p key={i}>{p}</p>)}
      <Tags items={skills} />
    </section>
  );
}


export function Experience() {
  return (
    <section id="experience" aria-label="Work experience">
      <h2 className="section-title">Experience</h2>
      <ol className="cards">
        {experience.map((job) => {
          const Wrap = job.href ? "a" : "div";
          const props = job.href ? { href: job.href, target: "_blank", rel: "noreferrer noopener" } : {};
          return (
            <li key={job.range + job.company}>
              <Wrap className="card exp" {...props}>
                <header className="when">{job.range}</header>
                <div>
                  <h3>{job.title} · {job.company}{job.href && <Arrow />}</h3>
                  <p>{job.description}</p>
                  <Tags items={job.tags} />
                </div>
              </Wrap>
            </li>
          );
        })}
      </ol>
      <a className="inline-link" href={profile.resume} target="_blank" rel="noreferrer noopener">
        View Full Resume <Arrow />
      </a>
    </section>
  );
}

function Thumb({ project, index }) {
  if (project.image) {
    return (
      <img
        className="thumb-image"
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
      />
    );
  }

  if (project.title === "Rally") {
    return (
      <div className="thumb thumb-rally" role="img" aria-label="Rally project under construction">
        <div className="rally-stripes" />
        <div className="rally-placeholder">
          <span className="rally-cone" aria-hidden="true">🚧</span>
          <strong>UNDER CONSTRUCTION</strong>
          <span>Something's taking shape.</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`thumb thumb-${index % 4}`} role="img" aria-label={`${project.title} preview placeholder`}>
      <span>{project.title}</span>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-label="Selected projects">
      <h2 className="section-title">Projects</h2>
      <ul className="cards">
        {projects.map((p, i) => (
          <li key={p.title}>
            <div className="card proj">
              <Thumb project={p} index={i} />
              <div>
                <h3>
                  <a className="stretch" href={p.href} target="_blank" rel="noreferrer noopener">
                    {p.title}<Arrow />
                  </a>
                </h3>
                <p>{p.description}</p>
                <Tags items={p.tags} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <a className="inline-link" href="/archive.html">View Full Project Archive <Arrow /></a>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <p>
        Designed in Figma and coded in Visual Studio Code by yours truly. Built with React and Vite,
        deployed with Vercel. Set in Bricolage Grotesque and Newsreader.
      </p>
    </footer>
  );
}
