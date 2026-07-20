import type { Metadata } from "next";
import { ProjectCard } from "./components/ProjectCard";
import { PublicationList } from "./components/PublicationList";
import { news, projects, publications, themes } from "./data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const selectedSlugs = ["traceevolve", "switchboard", "boids-agents", "protein-ligand-binding"];

export default function Home() {
  const selectedProjects = selectedSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <>
      <section className="hero container" aria-labelledby="home-title">
        <div className="hero-main">
          <p className="eyebrow">Researcher in foundation-model agents</p>
          <h1 id="home-title">Qi Zhang</h1>
          <p className="research-line">
            Foundation-Model Agents <span aria-hidden="true">·</span> Multi-Agent Systems{" "}
            <span aria-hidden="true">·</span> Post-Training <span aria-hidden="true">·</span> AI for Scientific Discovery
          </p>
          <p className="hero-statement">
            I study how language-model agents learn from trajectories, select task-dependent multi-agent structures, and create or use tools within verifiable workflows, with healthcare and molecular modelling as application settings.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/research/">Explore research</a>
            <a className="button" href="mailto:qi.zhang.agi@gmail.com">Email</a>
            <a className="button" href="https://github.com/QiRebecca" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="button" href="/assets/pdf/Qi_Zhang_CV.pdf" target="_blank" rel="noopener noreferrer">
              CV <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <aside className="hero-index" aria-label="Research programme overview">
          <p className="index-label">Research programme</p>
          <ol>
            {themes.map((theme) => (
              <li key={theme.number}>
                <span>{theme.number}</span>
                {theme.shortTitle}
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="section section-rule container intro-grid" aria-labelledby="bio-title">
        <div className="section-heading">
          <p className="eyebrow">Academic profile</p>
          <h2 id="bio-title">From model updates to scientific workflows.</h2>
        </div>
        <div className="prose-large">
          <p>
            My current projects examine four levels of an agent system. TraceEvolve studies post-training from evolutionary search traces; Switchboard measures multi-agent components in healthcare workflows; EffectGuard verifies the resolved effect of tool actions; and my Oxford dissertation evaluates molecular prediction under distribution shift.
          </p>
          <a className="text-link" href="/about/">Read the academic biography <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="section container" aria-labelledby="themes-title">
        <div className="section-bar">
          <div>
            <p className="eyebrow">Research themes</p>
            <h2 id="themes-title">Four connected levels of an agent system</h2>
          </div>
          <a className="text-link" href="/research/">Research overview <span aria-hidden="true">→</span></a>
        </div>
        <div className="theme-grid">
          {themes.map((theme) => (
            <article className="theme-card" key={theme.number}>
              <span className="theme-number">{theme.number}</span>
              <h3>{theme.title}</h3>
              <p>{theme.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="selected-research-title">
        <div className="container">
          <div className="section-bar">
            <div>
              <p className="eyebrow">Selected research</p>
              <h2 id="selected-research-title">Evidence across learning, coordination, and bioscience</h2>
            </div>
            <a className="text-link" href="/projects/">All projects <span aria-hidden="true">→</span></a>
          </div>
          <div className="project-grid">
            {selectedProjects.map((project) => (
              <ProjectCard project={project} key={project.slug} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="selected-publications-title">
        <div className="section-bar">
          <div>
            <p className="eyebrow">Selected publications</p>
            <h2 id="selected-publications-title">Accepted workshop papers</h2>
          </div>
          <a className="text-link" href="/publications/">All publication statuses <span aria-hidden="true">→</span></a>
        </div>
        <PublicationList items={publications.accepted} />
      </section>

      <section className="section section-rule container updates-grid" aria-labelledby="updates-title">
        <div>
          <p className="eyebrow">Recent updates</p>
          <h2 id="updates-title">Research and education</h2>
        </div>
        <ol className="news-list">
          {news.map((item) => (
            <li key={`${item.date}-${item.text}`}>
              <time>{item.date}</time>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
