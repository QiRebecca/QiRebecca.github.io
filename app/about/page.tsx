import type { Metadata } from "next";
import { PageHeader } from "../components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic biography, education, and research experience of Qi Zhang.",
  alternates: { canonical: "/about/" },
};

const experiences = [
  {
    period: "October 2025 to May 2026",
    role: "Research Assistant",
    institution: "Southern University of Science and Technology",
    detail:
      "Worked on TraceEvolve under the supervision of Professor Linyi Yang, studying trajectory learning and evolutionary training for language-model reasoning.",
  },
  {
    period: "Ongoing",
    role: "Research collaboration",
    institution: "University of Wisconsin–Madison",
    detail:
      "Collaborating with Professor Yu Ma on Switchboard, a controlled evaluation framework for adaptive multi-agent healthcare workflows.",
  },
  {
    period: "Ongoing",
    role: "Research collaboration",
    institution: "University of Oxford",
    detail:
      "Collaborating with Dr Lin Li and Professor Yarin Gal on constrained foundation-model post-training and AI-assisted scientific review, including distributed training and evaluation of 8B models.",
  },
  {
    period: "November 2024 to May 2025",
    role: "MMath dissertation",
    institution: "University of Oxford",
    detail:
      "Studied protein-ligand binding-affinity prediction under the supervision of Professor Garrett M. Morris.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Agent learning and multi-agent systems for reliable scientific AI."
        introduction="I study how language-model agents learn from traces, choose interaction structures, and execute through inspectable tools. Healthcare and molecular modelling are current application settings."
      />

      <section className="section section-rule container intro-grid" aria-labelledby="biography-title">
        <div className="section-heading">
          <p className="eyebrow">Biography</p>
          <h2 id="biography-title">Academic profile</h2>
        </div>
        <div className="prose-large">
          <p>
            I completed an integrated MMath in Mathematics and Statistics at the University of Oxford with Distinction, ranking in the top ten of my cohort.
          </p>
          <p>
            Since graduating, I have worked on trajectory-based post-training, controlled evaluation of multi-agent healthcare workflows, and runtimes for verifiable tool use. My dissertation provides prior experience in molecular machine learning and evaluation under distribution shift.
          </p>
          <div className="inline-links">
            <a href="/assets/pdf/Qi_Zhang_CV.pdf" target="_blank" rel="noopener noreferrer">Curriculum vitae <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/QiRebecca" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="/publications/">Publications</a>
            <a href="mailto:qi.zhang.agi@gmail.com">Email</a>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="education-title">
        <div className="section-bar">
          <div>
            <p className="eyebrow">Education</p>
            <h2 id="education-title">University of Oxford</h2>
          </div>
          <p className="section-date">October 2020 to June 2025</p>
        </div>
        <div className="education-card">
          <div>
            <h3>Integrated MMath in Mathematics and Statistics</h3>
            <p>Distinction · Top 10 in cohort</p>
          </div>
          <div>
            <p className="mini-label">Dissertation</p>
            <p><strong>Predictive Modelling of Protein-Ligand Binding Affinity</strong></p>
            <p>Supervisor: Professor Garrett M. Morris · Mark: 78 out of 100</p>
          </div>
          <div>
            <p className="mini-label">Selected academic training</p>
            <p>
              Advanced statistical machine learning, simulation, network analysis, stochastic genetics, and mathematical biology.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="experience-title">
        <div className="container">
          <div className="section-bar">
            <div>
              <p className="eyebrow">Research experience</p>
              <h2 id="experience-title">Selected roles and collaborations</h2>
            </div>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article key={`${experience.role}-${experience.institution}`}>
                <time>{experience.period}</time>
                <div>
                  <p className="mini-label">{experience.role}</p>
                  <h3>{experience.institution}</h3>
                  <p>{experience.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
