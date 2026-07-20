# Content Review

This file records unresolved content questions that were deliberately kept out of public claims. It is an editorial checklist, not a public page.

## Sources checked

- Academic CV created on 20 July 2026.
- Camera-ready EffectGuard workshop paper.
- Accepted Boids Agents workshop paper.
- Current TraceEvolve manuscript.
- Oxford MMath dissertation.
- Public metadata and READMEs for the repositories under `QiRebecca`.
- The two supplied OpenReview forum URLs. OpenReview's public web challenge prevented a full page scrape, but the URLs agree with the supplied brief and local accepted-paper files.

## Links still missing or requiring confirmation

- No verified Google Scholar profile was found. The site omits a Scholar link.
- No verified personal OpenReview profile was found. The site links individual papers only.
- The public `deepevolve` repository contains related post-training and OpenEvolve infrastructure, but its README does not identify it as the TraceEvolve manuscript implementation. The public site therefore does not label it as official TraceEvolve code.
- No public EffectGuard code repository was confirmed.
- No public Switchboard repository or manuscript was confirmed.
- No public Meaning-Preserving Rewriter repository or manuscript was confirmed.
- No public dissertation PDF or protein-ligand code repository was confirmed.

## Publication details requiring confirmation

- Author lists for the three manuscripts under review are anonymised or absent from the current public materials. The site omits named author lists for those manuscripts.
- Author lists for Switchboard and the Meaning-Preserving Rewriter should be added only after all authors approve a public listing.
- Confirm whether target venues should remain public while manuscripts are under review. They are currently shown because the latest CV discloses them.
- Confirm the final public title of TraceEvolve. The latest CV uses *TraceEvolve: Evolutionary Training Improves LLM Reasoning*, while the current manuscript file uses *TraceEvolve: Distilling Local Program Improvement from Evolutionary Search Traces*.
- Confirm whether the Nature submission should use the CV title or the current manuscript title before adding a paper link.

## Missing project images

- Switchboard architecture or controlled-evaluation diagram.
- SAGE runtime diagram exported from the public repository documentation.
- Meaning-Preserving Rewriter training and evaluation diagram.

The site uses restrained typographic project cards where no verified figure is available. It does not display generated research diagrams.

## Dates requiring confirmation

- Exact acceptance and presentation dates for EffectGuard. The site currently uses the verified year only in news.
- Exact acceptance date for Boids Agents. The site currently uses the verified year only.
- Start dates for the ongoing Oxford and Wisconsin research collaborations.

## CV privacy review

- The linked CV is the latest academic version found and includes a phone number. The HTML pages do not display the number. Confirm that the phone number is intended for a permanently public GitHub Pages PDF before deployment.
- The site displays the CV update period as July 2026 in documentation but does not expose local file metadata.

## Repository presentation follow-up

- `deepevolve` contains a tracked `.env` path and generated cache files in its public tree. Audit the file without copying any secret into issues or documentation, rotate any exposed credential, remove generated files from version control, and add appropriate ignore rules before pinning.
- `deepevolve` needs an English research-first README that clearly separates TraceEvolve, the general training framework, baseline software, model scale, results, and reproduction steps.
- `boids-evolution` currently appears as a fork and its public README is empty through the GitHub API. Add an English README, paper citation, reproduction steps, and an explicit provenance statement before pinning.
- `demo_o3`, `coolk`, and `sameme` need concise English summaries if they are intended for an international academic audience.
- `20bmodel` is empty and should remain unpinned pending a purpose and README.
- `QiZhangReport` appears to reproduce a different ICLR 2025 project and should remain unpinned unless Qi Zhang's contribution and repository purpose are clarified.

See `REPOSITORY_PRESENTATION.md` for the full pinning and cleanup recommendation.

