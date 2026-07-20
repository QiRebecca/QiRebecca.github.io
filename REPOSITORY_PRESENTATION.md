# Repository Presentation

This report is based on the 18 public repositories visible under `QiRebecca` on 20 July 2026. It recommends presentation changes only. No repository was renamed, archived, deleted, made private, or pinned.

## Recommended pin order

| Order | Current repository | Public-facing title | Reason and prerequisite |
| --- | --- | --- | --- |
| 1 | `Agentdemo` | SAGE: Scientific Agent Graph Engine | Strongest current systems evidence. Already has an English research-first README, architecture, tests, and a clear licence. |
| 2 | `KTH-QiZhang` | Natural-Language Autoencoding of Code-Model Activations | Strong experimental presentation with controls, negative results, reproducibility artefacts, and limitations. Add a concise GitHub description and topics. |
| 3 | `deepevolve` | TraceEvolve Training and Evaluation | Pin only after the tracked environment file and generated caches are audited, the relationship to the manuscript is made explicit, and the README is rewritten in English. |
| 4 | `boids-evolution` | Boids Agents for Collaborative Tool-Building | Pin after adding the accepted-paper README, authorship, provenance, citation, clean reproduction path, and a short description consistent with the paper title. |
| 5 | `codedemo` | Evolutionary Agent Optimisation Demo | A compact runnable demonstration of trace generation and evaluation. Rename and connect it explicitly to the research programme before pinning. |
| 6 | `QiRebecca.github.io` | Qi Zhang Academic Website | Pin after this website repository is created and deployed. It becomes the stable map of publications, projects, code, and the CV. |

The first two can be pinned with only small metadata edits. The next three need presentation or security cleanup first. The website should occupy one pin once deployed.

## Recommended metadata for pinned repositories

### `Agentdemo`

- Proposed title: **SAGE: Scientific Agent Graph Engine**
- Proposed description: `SAGE: a modular runtime for inspectable long-horizon scientific agents.`
- Topics: `llm-agents`, `agent-runtime`, `scientific-agents`, `task-graphs`, `tool-use`, `memory`, `rag`, `multi-agent`, `runtime-verification`, `python`
- README status: Strong. Shorten the opening slightly and add one architecture image for scanning.
- Public status: Remain public.
- Rename: `sage-agent-runtime` would be clearer, but the current website can absorb the existing name without an immediate rename.

### `KTH-QiZhang`

- Proposed title: **Natural-Language Autoencoding of Code-Model Activations**
- Proposed description: `A controlled study of natural-language bottlenecks for Qwen2.5-Coder residual-stream activations.`
- Topics: `interpretability`, `language-models`, `code-models`, `representation-learning`, `activation-analysis`, `qwen`, `pytorch`, `reproducibility`
- README status: Strong and unusually candid about negative absolute results. Add a two-sentence summary before the first long section and retain the limitations.
- Public status: Remain public.
- Rename: `nla-code-activations` would improve clarity.

### `deepevolve`

- Proposed title: **TraceEvolve Training and Evaluation**
- Proposed description: `Evolutionary LLM post-training from search traces and evaluator feedback.`
- Topics: `llm-post-training`, `trajectory-learning`, `evolutionary-search`, `program-optimisation`, `lora`, `sft`, `dpo`, `grpo`, `algotune`
- README status: Needs an English research-first rewrite. The current Chinese README describes a general engineering framework and does not establish paper-specific provenance.
- Public status: Keep public only after auditing the tracked `.env` path and removing generated caches from version control. Rotate any exposed credential without publishing its value.
- Rename: Keep the name if it becomes the paper implementation; otherwise use `llm-post-training-toolkit` and create a separate `traceevolve` repository.

### `boids-evolution`

- Proposed title: **Boids Agents for Collaborative Tool-Building**
- Proposed description: `Emergent multi-agent coordination and collaborative tool building using Boids-inspired interaction rules.`
- Topics: `multi-agent-systems`, `llm-agents`, `emergent-intelligence`, `tool-building`, `boids`, `decentralised-systems`, `agent-coordination`, `neurips-workshop`
- README status: Public README was empty through the API. Add the abstract, mechanism diagram, accepted workshop status, author list, setup, minimal reproduction command, result tables, limitations, citation, and fork provenance.
- Public status: Remain public after cleanup.
- Rename: `boids-agents` would match the paper and be easier to remember.

### `codedemo`

- Proposed title: **Evolutionary Agent Optimisation Demo**
- Proposed description: `A compact reproducible demo of program generation, evolutionary refinement, trace logging, and solver evaluation.`
- Topics: `llm-agents`, `program-optimisation`, `evolutionary-search`, `evaluation`, `python`, `reproducibility`
- README status: English and runnable, but it reads as a portfolio demonstration and overlaps with `deepevolve`. State its exact relationship to TraceEvolve and remove the phrase “showcase ML/NLP engineering skills”.
- Public status: Remain public if it stays a small reproducible companion repository.
- Rename: `evolutionary-agent-demo`.

### Future `QiRebecca.github.io`

- Proposed title: **Qi Zhang Academic Website**
- Proposed description: `Academic website for research in foundation-model agents, multi-agent systems, reliable execution, and AI for scientific discovery.`
- Topics: `academic-website`, `research-portfolio`, `llm-agents`, `multi-agent-systems`, `ai-for-science`, `github-pages`
- README status: The website repository created by this project includes installation, editing, validation, and deployment instructions.
- Public status: Remain public.
- Rename: The user-site repository name must remain `QiRebecca.github.io`.

## Repositories that should remain unpinned

| Repository | Current presentation | Recommendation |
| --- | --- | --- |
| `sameme` | Substantial Chinese product concept for historical-persona agents. | Keep public if actively developed. Add an English summary, safety boundaries, architecture, and a working demo before considering a research pin. |
| `coolk` | Chinese README for a local kitchen agent demo. | Keep public as a demo, add an English summary, and remain unpinned because it does not reinforce the central research identity. |
| `demo_o3` | Chinese setup notes for an O3 and OpenEvolve experiment. | Keep public if reproducible, remove provider-specific example endpoints, add an English experiment summary, and remain unpinned. |
| `KTH-QiZhang` | Strong experimental README. | Recommended pin after metadata changes; see above. |
| `QiZhangReport` | README reproduces an ICLR 2025 paper by other named authors. | Remain unpinned. Clarify Qi Zhang's contribution, fork or reproduction status, and why this is a separate repository. |
| `20bmodel` | Empty repository. | Keep unpinned. Add a purpose and README or make it private after confirming no public dependency. |
| `OpenHands` | Fork of a large external project. | Remain unpinned unless there is a maintained, documented contribution branch. |
| `AlgoTune` | Fork of the benchmark used by TraceEvolve. | Remain unpinned. Link it as a dependency from the research repository. |
| `openevolve` | Fork of an external implementation. | Remain unpinned. Link it as a baseline or dependency with upstream attribution. |
| `PromptBreeder` | Fork of an external implementation. | Remain unpinned. |
| `ReAct` | Fork of an external implementation. | Remain unpinned. |
| `Multi-Agents-Debate2` | Fork of an external implementation. | Remain unpinned. |
| `MAD` | Fork of an external implementation. | Remain unpinned. |
| `Paper2Code` | Fork of an external implementation. | Remain unpinned. |

## Repositories needing an English README

- `deepevolve`: English research narrative and paper-specific provenance are required.
- `demo_o3`: English summary, experimental question, results, and safe configuration guidance are required.
- `sameme`: English abstract and system overview would make the work accessible to an international audience.
- `coolk`: English abstract and clearer research relevance are required if the repository remains prominent.
- `boids-evolution`: A complete English README is required.
- `20bmodel`: Any README is required.

## Repositories that appear incomplete or confusing

- `20bmodel` is empty.
- `deepevolve` mixes a general training framework, a vendored AlgoTune tree, generated caches, and a tracked environment path. The relationship to TraceEvolve is unclear.
- `boids-evolution` is a fork with an empty public README and many generated experiment outputs. A clean reproducibility entry point is not obvious.
- `codedemo` overlaps with `deepevolve`; the intended boundary should be explicit.
- `QiZhangReport` appears to be a copy or reproduction of a different paper repository, but contribution and provenance are not explained.
- `KTH-QiZhang` is well documented but the repository name does not describe the work.
- `demo_o3`, `coolk`, and `sameme` use generic repository names that do not communicate their purpose.

## Suggested rename map

| Current name | Suggested name |
| --- | --- |
| `Agentdemo` | `sage-agent-runtime` |
| `KTH-QiZhang` | `nla-code-activations` |
| `boids-evolution` | `boids-agents` |
| `codedemo` | `evolutionary-agent-demo` |
| `demo_o3` | `openevolve-o3-experiments` |
| `coolk` | `chefflow-local-agent` |
| `sameme` | `sameme-historical-agents` |
| `QiZhangReport` | Rename only after contribution and provenance are clarified. |

Do not rename repositories until paper links, import paths, archived URLs, and collaborator expectations have been checked.
