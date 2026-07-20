import type { Metadata } from "next";
import { PageHeader } from "../components/PageHeader";
import { projects, themes } from "../data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Qi Zhang's research in agent learning, adaptive multi-agent systems, reliable execution, and AI for scientific discovery.",
  alternates: { canonical: "/research/" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="A single programme from post-training to scientific-agent systems."
        introduction="I study learned model updates, task-dependent multi-agent organisation, collaborative tool creation, and verifiable execution. Healthcare and molecular modelling provide concrete settings in which to test these methods."
      />
      <section className="research-themes container" aria-label="Research themes">
        {themes.map((theme) => {
          const related = theme.projectSlugs
            .map((slug) => projects.find((project) => project.slug === slug))
            .filter((project): project is (typeof projects)[number] => Boolean(project));

          return (
            <article className="research-theme" key={theme.number}>
              <header>
                <span className="theme-number">{theme.number}</span>
                <div>
                  <h2>{theme.title}</h2>
                  <p>{theme.description}</p>
                </div>
              </header>
              <div className="research-theme-body">
                <div>
                  <p className="mini-label">Questions</p>
                  {theme.number === "01" ? (
                    <p>How can search traces, feedback, preferences, and rewards become reusable capability updates without erasing earlier behaviour?</p>
                  ) : theme.number === "02" ? (
                    <p>Which interaction pattern, summary strategy, role structure, or route is appropriate for the current task and compute budget?</p>
                  ) : theme.number === "03" ? (
                    <p>How should an agent represent, approve, trace, and verify state-changing actions before they affect the world?</p>
                  ) : (
                    <p>How can learning systems support biological modelling and scientific reasoning while preserving reliability and evidential limits?</p>
                  )}
                </div>
                <div>
                  <p className="mini-label">Associated projects</p>
                  <ul className="project-link-list">
                    {related.map((project) => (
                      <li key={project.slug}>
                        <a href={`/projects/${project.slug}/`}>
                          <span>{project.shortTitle}</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="section section-tint" aria-labelledby="direction-title">
        <div className="container direction-grid">
          <div>
            <p className="eyebrow">Research direction</p>
            <h2 id="direction-title">How the projects connect</h2>
          </div>
          <div className="prose-large">
            <p>
              TraceEvolve studies model update rules; Switchboard and Boids Agents study organisation and collaborative tool creation; EffectGuard and SAGE study execution. Healthcare and protein-ligand prediction supply scientific tasks with measurable accuracy, reliability, and distribution-shift constraints. No single project covers every level; together they define a progression from learning to deployment in scientific workflows.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
