/* eslint-disable @next/next/no-img-element */
import type { Project } from "../data";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <a className="project-card-visual" href={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden="true">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            width="960"
            height="540"
            loading="lazy"
          />
        ) : (
          <span className="project-placeholder">
            <span>{project.shortTitle.slice(0, 2).toUpperCase()}</span>
            <small>{project.theme}</small>
          </span>
        )}
      </a>
      <div className="project-card-body">
        <div className="project-card-meta">
          <span className={`status status-${project.statusKind}`}>{project.status}</span>
          <span>{project.theme}</span>
        </div>
        <h3>
          <a href={`/projects/${project.slug}/`}>{project.shortTitle}</a>
        </h3>
        <p>{project.description}</p>
        <div className="inline-links">
          <a href={`/projects/${project.slug}/`}>Project details</a>
          {project.links.map((link) => (
            <a
              href={link.href}
              key={link.label}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {link.label}{link.href.startsWith("http") ? <span aria-hidden="true"> ↗</span> : null}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
