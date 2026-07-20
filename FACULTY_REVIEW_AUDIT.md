# Faculty-review audit

Second-pass review completed 20 July 2026 for a joint PhD audience spanning foundation models, next-generation agents, creativity in AI, and AI for bioscience.

## Overall judgement

The site now presents one research direction rather than four adjacent interests:

1. learn update rules from trajectories and feedback;
2. organise agents for the current task;
3. create and use tools within inspectable execution boundaries; and
4. evaluate these methods in healthcare and molecular modelling.

The strongest evidence appears first: TraceEvolve, Switchboard, Boids Agents, and the protein-ligand dissertation. EffectGuard and SAGE provide supporting evidence on reliable execution. The meaning-preserving rewriter and AI-assisted peer-review submissions remain in the record but are not used to define the main research identity.

## Route-by-route review

| Public route | Faculty-review outcome | Substantive revision |
| --- | --- | --- |
| `/` | Research identity is legible in the first screen. The four topics now read as stages of one agent system. | Replaced the abstract research statement with a concrete account of trajectory learning, task-dependent organisation, tool creation and use, and scientific settings. Replaced promotional wording about a “coherent programme” with named project evidence. Renamed the four stages to “Learn”, “Organise”, “Execute”, and “Evaluate”. Reordered selected work to foreground TraceEvolve, Switchboard, Boids Agents, and bioscience. |
| `/about/` | The page now functions as an academic biography rather than a second research overview. | Shortened the biography, replaced generic ambitions with completed or active projects, condensed coursework, moved the multi-agent healthcare collaboration before the secondary AI-review collaboration, and removed the repeated research-theme grid. |
| `/research/` | The connection between post-training, multi-agent structure, tool creation, execution, and science is explicit. | Rewrote the heading and introduction around one programme. Replaced the aspirational “continual scientific agents” section with a project-by-project account of how the levels connect, including the explicit caveat that no single project covers every level. |
| `/publications/` | Accepted and unaccepted work remain unmistakably separate. | Shortened the header, retained the workshop disclaimer, and converted section headings to direct sentence case. AI-assisted peer-review work remains only in the complete publication record and is not promoted elsewhere. |
| `/projects/` | The page has a clear evidential purpose and the order matches the target PhD. | Rewrote the header to state the programme and evidence policy. Reordered projects to TraceEvolve, Switchboard, Boids Agents, protein-ligand binding, EffectGuard, SAGE, and the meaning-preserving rewriter. |
| `/projects/traceevolve/` | Primary post-training evidence is clear, with review status and personal role visible immediately. | Replaced framework language with the concrete updater task. Added the under-review statement and role summary beside the title. Relabelled results as “Manuscript findings”. |
| `/projects/switchboard/` | The multi-agent and healthcare connection is direct, while unfinished work is not overstated. | Replaced the long-term-policy pitch with the implemented randomised component evaluation. Stated that quantitative results and the selection policy are not yet public. Added the candidate’s framework and evaluation role. |
| `/projects/boids-agents/` | This page provides the clearest evidence for creativity through collaborative tool creation. | Rewrote the summary around the tested question of coordination, specialisation, and tool creation. Added the equal-contribution role. Kept the accepted-workshop status in the opening screen. |
| `/projects/protein-ligand-binding/` | The bioscience evidence is concrete and appropriately bounded. | Tightened the summary around fingerprints, classical regressors, and three evaluation regimes. Added the dissertation role and retained the explicit non-peer-reviewed status. |
| `/projects/effectguard/` | The project supports reliable agent execution without displacing the central learning and bioscience agenda. | Added the single-author role and workshop status to the opening screen. Relabelled evidence as “Reported findings” and moved contribution before method. |
| `/projects/sage/` | The page is clearly systems evidence, not a publication claim. | Replaced the feature-heavy description with the inspectable runtime path. Added the implementation role and relabelled results as “Implementation evidence”. |
| `/projects/meaning-preserving-rewriter/` | The project is now visibly secondary and does not overstate detector-facing work. | Kept it last in the project order, made the SFT, DPO, and reinforcement-learning comparison explicit, and labelled results as current evidence. Hardware scale is described as distributed-training experience, never as an experimental result or performance measure. |

## Cross-site revisions

- Added a concise “My role” summary to the opening screen of every project.
- Moved the detailed contribution list before the method list.
- Added the complete publication-status statement near every project title.
- Replaced the universal “Main findings” heading with status-aware labels: reported findings, manuscript findings, current evidence, implementation evidence, or dissertation findings.
- Shortened descriptions and removed repeated formulations about reusable capabilities, reliability, and scientific discovery.
- Replaced generic nouns such as “framework” and “programme” with the actual intervention, training signal, runtime mechanism, benchmark, or workflow wherever the evidence allowed.
- Preserved the complete publication record while limiting AI-text detection and peer-review content to their own records.
- Reduced mobile display-heading sizes so long titles wrap cleanly at 375 pixels.

## Evidence and design checks

- Every public route was inspected at 1440 by 960 and 375 by 844 pixels.
- No route has horizontal overflow at either width.
- Status, role, and evidence labels are rendered from verified repository and CV content.
- Workshop papers are explicitly distinguished from ICML and NeurIPS main-conference papers.
- The eight-H100 setup appears only as technical infrastructure experience.
- The restrained Oxford-blue, off-white, serif-led design remains appropriate for a faculty application review.
