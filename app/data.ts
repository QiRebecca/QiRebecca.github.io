export type ProjectStatusKind = "accepted" | "review" | "preparation" | "project" | "thesis";

export type Project = {
  slug: string;
  shortTitle: string;
  title: string;
  description: string;
  status: string;
  statusKind: ProjectStatusKind;
  theme: string;
  role: string;
  period: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  links: { label: string; href: string }[];
  overview: string[];
  question: string;
  method: string[];
  contribution: string[];
  setting: string[];
  findings: string[];
  limitations: string[];
  publicationStatus: string;
  materials: string;
  citation?: string;
};

export const themes = [
  {
    number: "01",
    title: "Agent Learning and Foundation-Model Post-Training",
    shortTitle: "Learn from trajectories",
    description:
      "Training language models to turn search traces, evaluator feedback, preferences, and rewards into reusable update rules without erasing earlier behaviour.",
    projectSlugs: ["traceevolve", "meaning-preserving-rewriter"],
  },
  {
    number: "02",
    title: "Adaptive Multi-Agent Systems",
    shortTitle: "Organise for the task",
    description:
      "Measuring when interaction, summaries, roles, and routing improve a multi-agent workflow, and when their cost or failure modes outweigh the benefit.",
    projectSlugs: ["switchboard", "boids-agents"],
  },
  {
    number: "03",
    title: "Reliable Agent Execution",
    shortTitle: "Execute within bounds",
    description:
      "Binding consequential actions to approved effects and exposing tool calls, state, memory, and verification through inspectable runtimes.",
    projectSlugs: ["effectguard", "sage"],
  },
  {
    number: "04",
    title: "AI for Bioscience and Scientific Discovery",
    shortTitle: "Evaluate in science",
    description:
      "Using healthcare and molecular modelling tasks to test prediction, reliability, tool use, and generalisation under distribution shift.",
    projectSlugs: ["protein-ligand-binding", "switchboard", "sage"],
  },
];

export const projects: Project[] = [
  {
    slug: "traceevolve",
    shortTitle: "TraceEvolve",
    title: "TraceEvolve: Evolutionary Training Improves LLM Reasoning",
    description:
      "Trains a language-model updater to predict improved programs from recent search attempts and evaluator feedback.",
    status: "Under Review",
    statusKind: "review",
    theme: "Agent Learning and Foundation-Model Post-Training",
    role: "Research design, model training, evaluation, and analysis",
    period: "October 2025 to May 2026",
    image: "/images/projects/traceevolve.webp",
    imageAlt:
      "TraceEvolve pipeline from teacher search through trace filtering to student-updater evaluation.",
    imageCaption: "TraceEvolve overview from the manuscript.",
    links: [],
    overview: [
      "TraceEvolve treats iterative program refinement as sequence learning over evolutionary search traces. Instead of imitating only a final solution, a student updater learns to predict the next improved solver from recent attempts and evaluator feedback.",
      "The work was conducted during a research assistantship with Professor Linyi Yang at the Southern University of Science and Technology.",
    ],
    question:
      "Can the local update rule implicit in evaluator-guided evolutionary search be distilled into a reusable model rather than recomputed for every task?",
    method: [
      "Convert executable evolutionary-search traces into supervised next-step examples.",
      "Train language-model updaters with trajectory supervision and parameter-efficient adaptation.",
      "Evaluate program improvement with correctness, speed, reliability, and edit-conditioning probes.",
    ],
    contribution: [
      "Designed the evolution-distillation formulation and trajectory-learning pipeline.",
      "Trained and evaluated updater models across open-ended program optimisation and reasoning settings.",
      "Analysed localised parameter changes associated with learned evolutionary behaviour.",
    ],
    setting: [
      "OpenEvolve search traces and AlgoTune program-optimisation tasks.",
      "Trajectory-supervised fine-tuning with LoRA and a shared language-model backbone.",
      "Held-out tasks evaluated with both central-tendency and reliability measures.",
    ],
    findings: [
      "The current manuscript reports that short, recent evolution traces provide an effective supervision signal for reusable program improvement.",
      "It also reports that conclusions based only on mean speedup can be misleading because program speedups are heavy-tailed.",
    ],
    limitations: [
      "The current experiments focus on executable program-optimisation tasks.",
      "The manuscript is under review, and its paper-specific code release has not been confirmed.",
    ],
    publicationStatus: "Submitted to NeurIPS 2026 and currently under review.",
    materials:
      "A related public training repository exists, but its status as the paper-specific implementation has not been confirmed. It is therefore not linked here as official code.",
  },
  {
    slug: "switchboard",
    shortTitle: "Switchboard",
    title:
      "Switchboard: Causal Evaluation and Adaptive Structure Selection for Multi-Agent Healthcare Workflows",
    description:
      "Randomises workflow components to estimate how interaction and summarisation affect accuracy, reliability, and inference cost in healthcare tasks.",
    status: "In Preparation",
    statusKind: "preparation",
    theme: "Adaptive Multi-Agent Systems",
    role: "Framework design and evaluation; selection policy in progress",
    period: "Ongoing",
    links: [],
    overview: [
      "Switchboard evaluates architectural components as interventions. It studies whether interaction, summarisation, role structure, and routing have stable or context-dependent effects on task outcomes.",
      "The work is a research collaboration with Professor Yu Ma at the University of Wisconsin–Madison.",
    ],
    question:
      "Which multi-agent components improve performance for a given task, and when do their reliability and inference costs outweigh their benefits?",
    method: [
      "Randomise selected architectural components within controlled multi-agent workflows.",
      "Estimate component-level and context-dependent effects on accuracy, reliability, and inference cost.",
      "Develop a task-dependent policy for choosing an appropriate structure under performance and compute constraints.",
    ],
    contribution: [
      "Developed the controlled component-evaluation framework.",
      "Applied the framework to healthcare question answering and visual question answering tasks.",
      "Is developing the context-dependent structure-selection policy.",
    ],
    setting: [
      "PubMedQA, MedQA, and VQA-RAD.",
      "Matched workflows with controlled changes to interaction and summarisation components.",
      "Joint measurement of task performance, reliability, and inference cost.",
    ],
    findings: [
      "The completed evaluation framework separates component effects from end-to-end pipeline performance.",
      "Quantitative manuscript results and the task-dependent structure-selection policy are not yet public.",
    ],
    limitations: [
      "The current evaluation is concentrated in healthcare tasks.",
      "A final policy for dynamic structure selection has not yet been completed.",
    ],
    publicationStatus: "Manuscript in preparation for AAAI.",
    materials: "No public paper-specific repository or manuscript is currently linked.",
  },
  {
    slug: "effectguard",
    shortTitle: "EffectGuard",
    title: "Approve the Effect, Not the Tool Call: Preventing Stale Consent in Tool-Using Agents",
    description:
      "A runtime that binds human approval to the resolved effect of a consequential action and revalidates that effect immediately before execution.",
    status: "Accepted",
    statusKind: "accepted",
    theme: "Reliable Agent Execution",
    role: "Single-author problem formulation, runtime design, implementation, and evaluation",
    period: "June 2026 to July 2026",
    image: "/images/projects/effectguard.webp",
    imageAlt:
      "EffectGuard diagram comparing stale consent with commit-time validation of an effect contract.",
    imageCaption: "EffectGuard mechanism diagram from the accepted paper.",
    links: [{ label: "Paper", href: "https://openreview.net/forum?id=lClCNawtQB" }],
    overview: [
      "EffectGuard formalises human approval as an effect-bound contract. It addresses cases where an apparently unchanged tool call can commit a broader outcome after aliases, queries, defaults, resource pointers, or plans change.",
      "The runtime previews the approval-time effect, stores a consent predicate, resolves the effect again at commit time, and executes only when the committed effect remains within the approved boundary.",
    ],
    question:
      "What should user approval bind to when a stateful agent can resolve the same tool call to a different real-world effect at commit time?",
    method: [
      "Model approval as a predicate over resolved effects rather than only over tool names or surface arguments.",
      "Re-preview the effect immediately before execution through a domain adapter.",
      "Block, recover, or request renewed approval when the committed effect exceeds the approved boundary.",
    ],
    contribution: [
      "Formalised the stale-consent problem and the effect-bound approval contract.",
      "Designed the commit-time re-preview guard and runtime adapter interface.",
      "Built and evaluated stateful email, database, payment, and calendar tasks.",
    ],
    setting: [
      "Controlled tasks covering dynamic aliases, mutable queries, defaults, pointers, and replanning.",
      "Comparisons across approval boundaries and effect-extraction conditions.",
      "Separate measurement of safety blocking and downstream recovery.",
    ],
    findings: [
      "In the paper's controlled exposure cases, the full EffectGuard runtime committed no broadened effects.",
      "Extractor robustness and conservative handling define an important reliability boundary, while safe recovery remains a separate systems problem.",
    ],
    limitations: [
      "EffectGuard requires domain adapters that can preview consent-relevant effects.",
      "Conservative handling of uncertain effects can increase blocking, and recovery from safe blocking remains incomplete.",
    ],
    publicationStatus: "Accepted at the ICML 2026 AIWILD Workshop. This is a workshop paper.",
    materials: "The paper is public on OpenReview. No public code repository has been confirmed.",
    citation:
      "Qi Zhang. Approve the Effect, Not the Tool Call: Preventing Stale Consent in Tool-Using Agents. Second Workshop on Agents in the Wild: Safety, Security, and Beyond at ICML, 2026.",
  },
  {
    slug: "boids-agents",
    shortTitle: "Boids Agents",
    title: "Revisiting Boids for Emergent Intelligence via Multi-Agent Collaborative Tool-Building",
    description:
      "Tests whether Boids-inspired local rules support sustained coordination, specialisation, and collaborative tool creation among language-model agents.",
    status: "Accepted",
    statusKind: "accepted",
    theme: "Adaptive Multi-Agent Systems",
    role: "Equal-contribution co-author; system implementation and evaluation",
    period: "August 2025 to October 2025",
    image: "/images/projects/boids.webp",
    imageAlt:
      "Boids Agents tool-building infrastructure with a shared registry, tests, reflections, and personal tool spaces.",
    imageCaption: "Collaborative tool-building infrastructure from the accepted paper.",
    links: [
      { label: "Paper", href: "https://openreview.net/forum?id=46LJ81Yqm2" },
      { label: "Code", href: "https://github.com/QiRebecca/boids-evolution" },
    ],
    overview: [
      "Boids Agents studies emergent coordination through collaborative tool construction. Agents use simple local interaction rules rather than a fixed central workflow.",
      "Each agent observes a shared tool environment, reflects on complementarity and history, builds or refines a tool, and contributes tested artefacts back to the ecosystem.",
    ],
    question:
      "Can simple decentralised interaction rules produce sustained coordination, specialisation, and tool complexity in a society of language-model agents?",
    method: [
      "Translate Boids-inspired cohesion, separation, and alignment into cognitive coordination rules.",
      "Run an observe-reflect-build cycle over shared tools, tests, and agent histories.",
      "Measure tool complexity, adoption, reliability, diversity, and specialisation under matched conditions.",
    ],
    contribution: [
      "Co-developed the multi-agent tool-building system and experimental infrastructure.",
      "Built shared registries, automated tests, and measures for tool complexity and ecosystem behaviour.",
      "Evaluated coordination mechanisms and evolutionary selection in open-ended domains.",
    ],
    setting: [
      "Open-ended tool-building tasks in healthcare analytics and literary analysis domains.",
      "Matched agent populations and horizons across baseline and Boids-inspired conditions.",
      "Tool Complexity Index reported alongside adoption and test reliability.",
    ],
    findings: [
      "The accepted paper reports that Boids-style coordination sustains longer-horizon exploration and diversity than uncoordinated baselines in the studied settings.",
      "The analysis treats complexity together with adoption and reliability rather than using code size alone as evidence of useful tools.",
    ],
    limitations: [
      "The experiments use a bounded set of domains and model families.",
      "Tool-complexity measures are proxies and should be interpreted with adoption and correctness measures.",
    ],
    publicationStatus:
      "Accepted at the NeurIPS 2025 Workshop on Scaling Environments for Agents. This is a workshop paper.",
    materials: "The paper and public implementation are linked above.",
    citation:
      "Xisen Wang and Qi Zhang. Revisiting Boids for Emergent Intelligence via Multi-Agent Collaborative Tool-Building. NeurIPS Workshop on Scaling Environments for Agents, 2025. Equal contribution.",
  },
  {
    slug: "sage",
    shortTitle: "SAGE",
    title: "SAGE: A Runtime for Long-Horizon Scientific Agents",
    description:
      "A Python runtime that exposes task graphs, retrieval, memory, typed tools, handoffs, artefacts, and execution traces for inspection and testing.",
    status: "Technical Project",
    statusKind: "project",
    theme: "Reliable Agent Execution",
    role: "Runtime architecture, implementation, tests, and documentation",
    period: "2026",
    links: [{ label: "Code", href: "https://github.com/QiRebecca/Agentdemo" }],
    overview: [
      "SAGE is a modular agent runtime built to make long-horizon execution inspectable. It turns a natural-language goal into structured state, a task graph, routed context, tool execution, specialist handoffs, artefacts, and a deterministic trace.",
      "The system separates the runtime from the decision policy so that reproducible deterministic tests and model-backed policies can share the same execution loop.",
    ],
    question:
      "What runtime abstractions make long-horizon scientific-agent workflows inspectable, testable, and extensible without hiding execution inside a monolithic framework?",
    method: [
      "Represent goals, task nodes, memories, skills, tool calls, results, and handoffs as explicit state objects.",
      "Route context across document, memory, skill, and tool indexes.",
      "Execute typed tools, verify required artefacts, and emit deterministic JSONL traces.",
    ],
    contribution: [
      "Designed and implemented the runtime architecture in plain Python.",
      "Built AgentKernel, TaskGraphPlanner, ContextRouter, registries, memory, policy, handoff, trace, and verification modules.",
      "Added deterministic smoke tests and examples for model-backed policies.",
    ],
    setting: [
      "Local deterministic runs for reproducible smoke testing.",
      "Optional OpenAI Responses and OpenAI-compatible chat-completions policies.",
      "Ignored local run directories containing task graphs, retrieval results, tool calls, handoffs, traces, reports, and verification outputs.",
    ],
    findings: [
      "The public implementation demonstrates a complete inspectable execution path from goal parsing to verified artefacts.",
      "Its architecture exposes clear extension boundaries for models, retrieval, memory, skills, tools, handoffs, tracing, and verification.",
    ],
    limitations: [
      "The default retriever and memory store are intentionally lightweight local implementations.",
      "The repository is systems evidence rather than a peer-reviewed research result.",
    ],
    publicationStatus: "Selected technical project. It is not presented as a peer-reviewed publication.",
    materials: "The implementation, architecture notes, tests, and extension documentation are public on GitHub.",
  },
  {
    slug: "protein-ligand-binding",
    shortTitle: "Protein-Ligand Binding",
    title: "Predictive Modelling of Protein-Ligand Binding Affinity",
    description:
      "An Oxford MMath dissertation comparing molecular fingerprints and classical regressors under standard, out-of-distribution, and zero-ligand-bias evaluation.",
    status: "MMath Dissertation",
    statusKind: "thesis",
    theme: "AI for Bioscience and Scientific Discovery",
    role: "Dissertation research, implementation, evaluation, and analysis",
    period: "November 2024 to May 2025",
    image: "/images/projects/protein-ligand.webp",
    imageAlt:
      "CASF-2016 comparison of Pearson correlation and root-mean-square error across fingerprints and models.",
    imageCaption: "CASF-2016 benchmark comparison from the MMath dissertation.",
    links: [],
    overview: [
      "This Oxford dissertation studied machine-learning prediction of protein-ligand binding affinity using molecular interaction fingerprints. It compared standard benchmarks with out-of-distribution and zero-ligand-bias evaluations.",
      "The dissertation was supervised by Professor Garrett M. Morris and received a mark of 78 out of 100.",
    ],
    question:
      "How do molecular fingerprints and classical machine-learning models generalise when ligand identity and benchmark distribution shift beyond standard evaluation conditions?",
    method: [
      "Train classical regressors using ECIF, PLEC, and a PLEC representation with Sort and Slice pooling.",
      "Compare linear regression, Random Forest, XGBoost, LightGBM, and tuned modelling settings where applicable.",
      "Evaluate with cross-validation, CASF-2016, out-of-distribution, and zero-ligand-bias benchmarks using RMSE and Pearson correlation.",
    ],
    contribution: [
      "Implemented the data, fingerprint, modelling, and evaluation pipeline.",
      "Integrated Sort and Slice pooling into PLEC to eliminate hash-bit collisions in the pooled representation.",
      "Analysed fingerprint behaviour, feature importance, efficiency, and robustness across evaluation settings.",
    ],
    setting: [
      "PDBbind v2020 training data and the CASF-2016 core set.",
      "Zero-ligand-bias and out-of-distribution test sets.",
      "ECIF, PLEC, and PLEC with Sort and Slice pooling.",
    ],
    findings: [
      "ECIF was strongest across most tested tree-based settings, while PLEC performed best in the linear-regression comparisons.",
      "Sort and Slice removed pooling collisions and supported feature-level analysis, but did not produce a universal predictive improvement across benchmarks.",
    ],
    limitations: [
      "The study uses classical fingerprint-based models rather than three-dimensional foundation models.",
      "Results depend on the benchmark splits and available structural data.",
    ],
    publicationStatus: "Oxford integrated MMath dissertation. It is not presented as a peer-reviewed publication.",
    materials: "The dissertation PDF and a public code repository have not been confirmed for release.",
  },
  {
    slug: "meaning-preserving-rewriter",
    shortTitle: "Meaning-Preserving Rewriter",
    title: "Constrained Foundation-Model Post-Training for Meaning-Preserving Rewriting",
    description:
      "Compares SFT, DPO, and reinforcement-learning objectives for detector-facing rewriting under semantic and quality constraints.",
    status: "In Preparation",
    statusKind: "preparation",
    theme: "Agent Learning and Foundation-Model Post-Training",
    role: "Post-training pipeline, evaluation, and distributed training infrastructure",
    period: "Ongoing",
    links: [],
    overview: [
      "The project formulates rewriting as a constrained optimisation problem. It combines post-training and evaluation pipelines to change detector-facing behaviour while preserving semantics, fluency, and user-facing quality.",
      "The work is a research collaboration with Dr Lin Li and Professor Yarin Gal.",
    ],
    question:
      "How can a language model optimise a target rewriting behaviour without degrading meaning, fluency, or the user's reading experience?",
    method: [
      "Supervised fine-tuning, direct preference optimisation, and reinforcement-learning-based objectives.",
      "Reward design and model comparison under semantic and quality constraints.",
      "Distributed training and evaluation pipelines for 8B language models.",
    ],
    contribution: [
      "Developed the constrained post-training and evaluation pipeline.",
      "Built distributed training infrastructure for 8B models on eight H100 GPUs; this is technical experience rather than an experimental result.",
      "Studied detector-based evaluation together with semantic and quality constraints.",
    ],
    setting: [
      "8B language models trained with SFT, DPO, and reinforcement-learning objectives.",
      "Eight H100 GPUs used as training and evaluation infrastructure, not as a measure of scientific performance.",
      "Multiple detector and meaning-preservation checks.",
    ],
    findings: [
      "The training and evaluation pipeline is implemented, but quantitative manuscript results are not public.",
      "No scientific performance claim is made from the hardware scale or the existence of the infrastructure.",
    ],
    limitations: [
      "Detector behaviour can vary substantially across model scale and evaluation thresholds.",
      "The manuscript is in preparation and no public paper-specific repository has been confirmed.",
    ],
    publicationStatus: "Manuscript in preparation for AAAI.",
    materials: "No public paper-specific repository or manuscript is currently linked.",
  },
];

export const publications = {
  accepted: [
    {
      year: "2026",
      venue: "ICML 2026 AIWILD Workshop",
      title: "Approve the Effect, Not the Tool Call: Preventing Stale Consent in Tool-Using Agents",
      authors: "Qi Zhang",
      status: "Accepted Workshop Paper",
      links: [
        { label: "Paper", href: "https://openreview.net/forum?id=lClCNawtQB" },
        { label: "Project", href: "/projects/effectguard/" },
      ],
    },
    {
      year: "2025",
      venue: "NeurIPS 2025 SEA Workshop",
      title: "Revisiting Boids for Emergent Intelligence via Multi-Agent Collaborative Tool-Building",
      authors: "Xisen Wang*, Qi Zhang* — equal contribution",
      status: "Accepted Workshop Paper",
      links: [
        { label: "Paper", href: "https://openreview.net/forum?id=46LJ81Yqm2" },
        { label: "Project", href: "/projects/boids-agents/" },
        { label: "Code", href: "https://github.com/QiRebecca/boids-evolution" },
      ],
    },
  ],
  review: [
    {
      year: "2026",
      venue: "NeurIPS 2026 Submission",
      title: "TraceEvolve: Evolutionary Training Improves LLM Reasoning",
      authors: "Author list withheld during review",
      status: "Under Review",
      links: [{ label: "Project", href: "/projects/traceevolve/" }],
    },
    {
      year: "2026",
      venue: "NeurIPS 2026 Submission",
      title: "Position: AI-Driven Peer Review Could Destroy the Scientific Publication System",
      authors: "Author list withheld during review",
      status: "Under Review",
      links: [],
    },
    {
      year: "2026",
      venue: "Nature Submission",
      title: "Gaming AI-Assisted Peer Reviews Poses New Risks to the Scientific Community",
      authors: "Author list withheld during review",
      status: "Under Review",
      links: [],
    },
  ],
  preparation: [
    {
      year: "2026",
      venue: "Manuscript in Preparation",
      title: "Switchboard: Causal Evaluation and Dynamic Structure Selection for Multi-Agent Healthcare Workflows",
      authors: "Author list not yet public",
      status: "In Preparation",
      links: [{ label: "Project", href: "/projects/switchboard/" }],
    },
    {
      year: "2026",
      venue: "Manuscript in Preparation",
      title: "Meaning-Preserving Rewriter for AI-Text Detection",
      authors: "Author list not yet public",
      status: "In Preparation",
      links: [{ label: "Project", href: "/projects/meaning-preserving-rewriter/" }],
    },
  ],
};

export const news = [
  {
    date: "2026",
    text: "Presented EffectGuard at the ICML 2026 AIWILD Workshop.",
  },
  {
    date: "2025",
    text: "Boids Agents was accepted at the NeurIPS 2025 SEA Workshop.",
  },
  {
    date: "June 2025",
    text: "Completed the integrated MMath in Mathematics and Statistics at the University of Oxford with Distinction.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
