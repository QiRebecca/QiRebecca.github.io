import type { Metadata } from "next";
import { PageHeader } from "../components/PageHeader";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data";

const projectOrder = [
  "traceevolve",
  "switchboard",
  "boids-agents",
  "protein-ligand-binding",
  "effectguard",
  "sage",
  "meaning-preserving-rewriter",
];

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Research projects by Qi Zhang across foundation-model agents, multi-agent systems, reliable execution, and bioscience.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  const orderedProjects = projectOrder
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Evidence across agent learning, system organisation, execution, and bioscience."
        introduction="Projects are ordered by their relevance to this research programme. Each page separates verified results from work under review or preparation and states my contribution."
      />
      <section className="section container" aria-label="All projects">
        <div className="project-grid project-grid-all">
          {orderedProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
