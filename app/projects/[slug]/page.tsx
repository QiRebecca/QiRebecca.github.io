/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.shortTitle,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}/` },
  };
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="detail-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const evidenceHeading = project.statusKind === "accepted"
    ? "Reported findings"
    : project.statusKind === "thesis"
      ? "Dissertation findings"
      : project.statusKind === "review"
        ? "Manuscript findings"
        : project.statusKind === "project"
          ? "Implementation evidence"
          : "Current evidence";

  return (
    <>
      <article className="project-detail">
        <header className="project-hero container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/projects/">Projects</a>
            <span aria-hidden="true">/</span>
            <span>{project.shortTitle}</span>
          </nav>
          <div className="project-hero-grid">
            <div>
              <div className="project-card-meta">
                <span className={`status status-${project.statusKind}`}>{project.status}</span>
                <span>{project.period}</span>
              </div>
              <h1>{project.title}</h1>
              <p className="project-deck">{project.description}</p>
              <p className="project-status-line">{project.publicationStatus}</p>
              {project.links.length ? (
                <div className="hero-actions">
                  {project.links.map((link, index) => (
                    <a
                      className={`button${index === 0 ? " button-primary" : ""}`}
                      href={link.href}
                      key={link.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <aside className="project-fact" aria-label="Project context">
              <p className="mini-label">Research theme</p>
              <p>{project.theme}</p>
              <p className="mini-label project-role-label">My role</p>
              <p>{project.role}</p>
            </aside>
          </div>
        </header>

        {project.image ? (
          <figure className="project-figure container-wide">
            <div className="project-figure-frame">
              <img
                src={project.image}
                alt={project.imageAlt || ""}
                width="1280"
                height="720"
              />
            </div>
            {project.imageCaption ? <figcaption>{project.imageCaption}</figcaption> : null}
          </figure>
        ) : null}

        <div className="container project-content">
          <section className="project-section project-overview" aria-labelledby="overview-title">
            <div>
              <p className="section-index">01</p>
              <h2 id="overview-title">Overview</h2>
            </div>
            <div className="prose-large">
              {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>

          <section className="project-section" aria-labelledby="question-title">
            <div>
              <p className="section-index">02</p>
              <h2 id="question-title">Research question</h2>
            </div>
            <p className="pull-quote">{project.question}</p>
          </section>

          <section className="project-section paired-details" aria-label="Contribution and method">
            <div>
              <p className="section-index">03</p>
              <h2>My contribution</h2>
              <TextList items={project.contribution} />
            </div>
            <div>
              <p className="section-index">04</p>
              <h2>Method</h2>
              <TextList items={project.method} />
            </div>
          </section>

          <section className="project-section paired-details" aria-label="Experimental setting and evidence">
            <div>
              <p className="section-index">05</p>
              <h2>Experimental setting</h2>
              <TextList items={project.setting} />
            </div>
            <div>
              <p className="section-index">06</p>
              <h2>{evidenceHeading}</h2>
              <TextList items={project.findings} />
            </div>
          </section>

          <section className="project-section paired-details" aria-label="Limitations and publication status">
            <div>
              <p className="section-index">07</p>
              <h2>Limitations</h2>
              <TextList items={project.limitations} />
            </div>
            <div>
              <p className="section-index">08</p>
              <h2>Publication status</h2>
              <p>{project.publicationStatus}</p>
              <h3 className="subsection-title">Code and materials</h3>
              <p>{project.materials}</p>
            </div>
          </section>

          {project.citation ? (
            <section className="citation-block" aria-labelledby="citation-title">
              <p className="section-index">09</p>
              <h2 id="citation-title">Citation</h2>
              <p>{project.citation}</p>
            </section>
          ) : null}

          <nav className="project-next" aria-label="Project navigation">
            <a href="/projects/">← All projects</a>
            <a href="/research/">Research themes →</a>
          </nav>
        </div>
      </article>
    </>
  );
}
