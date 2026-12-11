import React from "react";
import { createRoot } from "react-dom/client";
import { projects, profile } from "./data";
import { Arrow } from "./components/Icons";
import "./styles.css";

function Archive() {
  return (
    <main className="archive">
      <a className="inline-link back" href="/">← {profile.name}</a>
      <h1>All Projects</h1>
      <table>
        <thead>
          <tr><th>Project</th><th className="hide-sm">Built with</th><th>Links</th></tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.title}>
              <td className="t">{p.title}</td>
              <td className="hide-sm">{p.tags.join(" · ")}</td>
              <td className="l">
                <a href={p.href} target="_blank" rel="noreferrer noopener">Live <Arrow /></a>
                <a href={p.github} target="_blank" rel="noreferrer noopener">GitHub <Arrow /></a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><Archive /></React.StrictMode>);
