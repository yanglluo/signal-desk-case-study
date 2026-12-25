# Signal Desk — Engineering a human-reviewed AI workflow

**Yang Luo · Software Engineering / Applied AI / Product Engineering**

Signal Desk turns scattered media discovery into a reviewable, evidence-backed briefing. I worked on a private media-monitoring application during my internship, covering the path from intake and classification to analyst review and report preparation. Rather than treating an AI label as a final result, the system keeps the source evidence, model suggestion and human decision separate.

[Architecture](ARCHITECTURE.md) · [Fictional walkthrough](WORKFLOW.md) · [Synthetic demo source](demo/index.html) · [Demo test results](demo/TEST-RESULTS.txt) · [Public scope](PUBLIC-SCOPE.md)

> **A confidentiality-safe portfolio case study, not the actual client application.** The interactive example is an independently written simulator with entirely invented organizations, headlines, article bodies, decisions and numbers. It does not contain company code, production screenshots, real clients, a reproduction of internal configuration, or a live model connection.

## 60-second demo

Download this repository and open `demo/index.html` in a browser. No installation, API key or internet connection is needed.

1. Run the simulated intake: six fictional discovery events become five unique candidates.
2. Inspect the article that has no readable body and the article with a fabricated evidence quote. Approval is disabled for both.
3. Open the service-schedule article. Change the scripted negative suggestion to neutral and explicitly approve it.
4. Replay the same batch. Existing records and human decisions survive; the queue does not gain duplicate coverage items.
5. Download the illustrative briefing. It contains only the approved records and the reviewer's final labels.

These are deterministic behaviors of the independent demo. They are **not** claims about a live client run, model accuracy, production scale, or operational performance.

## Problem and my contribution

Media-monitoring workflows can involve overlapping feeds, inaccessible pages, repeated articles, AI classifications and manual editorial decisions. The difficult part is not simply generating a summary. It is preventing missing evidence, retries or an unreviewed model suggestion from becoming an official item.

My contribution was to lead development of the workflow, connect the ingestion and review experience, and focus on the reliability and validation required to make the workflow useful. I used AI-assisted development tools as part of building, reviewing and debugging the application. The public case study explains the system design and tradeoffs; it does not expose the private implementation.

The main engineering decisions:

| Failure to prevent | Decision | Why |
| --- | --- | --- |
| Duplicate delivery creates duplicate coverage | Normalize URLs, distinguish source discoveries from unique placements and preserve provenance | Related stories are not necessarily duplicate publications |
| Incomplete source lookup appears successful | Keep per-provider status, bounded retries and resumable job state | A partial run should not be presented as an empty successful run |
| Model returns unsupported evidence | Validate structured fields and check evidence against the current article | An apparently plausible response is not evidence |
| A suggested label becomes official by accident | Keep model suggestion and human decision separate; require explicit approval for report eligibility | The reviewer owns the release decision |
| Another workspace's record appears in a view or export | Enforce role and workspace boundaries across operations | UI filtering alone is not authorization |
| Missing required fields disappear during report generation | Validate required content before export | An incomplete report should be surfaced instead of silently produced |

## Architecture

```mermaid
flowchart LR
    S["Discovery sources"] --> I["Normalize, deduplicate & track provenance"]
    I --> T["Retrieve accessible article text"]
    T --> A["Structured AI suggestion"]
    A --> V["Validate schema and source evidence"]
    V --> R["Human review queue"]
    T -->|"Missing text"| F["Follow-up"]
    V -->|"Invalid evidence"| F
    F --> R
    R -->|"Explicit approval"| E["Validate report eligibility"]
    E --> O["Briefing / approved coverage"]
    R -->|"Reject or hold"| H["Review history"]
```

**Private implementation stack (high-level only):** React, TypeScript, Vite, authenticated serverless APIs, Supabase/PostgreSQL, structured OpenAI responses, report generation and Vitest.

**Public demo stack:** self-contained HTML, CSS and JavaScript with deterministic fictional data and a scripted suggestion. It has no backend, authentication, secret keys or external inference. Its workspace filter illustrates a contract, not a proof of production tenant isolation.

See [architecture and tradeoffs](ARCHITECTURE.md) for the conceptual responsibilities, state transitions and limitations.

## Evidence: what is actually demonstrated

The public simulator has a deliberately small testable contract.

| Check | Synthetic demonstration |
| --- | --- |
| URL normalization and duplicate delivery | Six events become five candidate rows; replay preserves the same five |
| Unsupported quote | Approval is blocked when evidence is absent from the article |
| Missing body | Approval is blocked when source text is unavailable |
| Review ownership | A scripted negative suggestion remains recorded while the reviewer approves neutral |
| Release gate | No records enter the report before human approval; rejection removes an approved record |
| Partial discovery | Simulated timeout is visible separately from the retained candidate list |
| Workspace boundary illustration | An unrelated fictional workspace fixture is excluded by the simulator |

Run `node demo/test-engine.cjs` to reproduce the 10 synthetic engine checks. The demo UI was also exercised in a browser: intake, approval, sentiment correction, evidence gates, replay and report preview were checked. These results apply only to this newly authored simulator, **not** the original company's tests or production system.

## Next steps and tradeoffs

If I were evolving the architecture, my priorities would be durable idempotency under concurrent workers, structured failure and retry metrics, and a labeled evaluation set that separates source retrieval quality from classification quality. A matching evidence excerpt is a useful minimum gate, but it does not establish a model's relevance or sentiment judgment. Review is still necessary.

For the public demonstration, the next step is an optional static deployment and a short walkthrough video, after a confidentiality review. I would measure demo behavior honestly rather than extrapolate synthetic counts into production results.

## Public scope

This repository separates documentation of a private engineering workflow from an entirely independent illustrative demo. No real client or operational dataset, company source code, private configuration, production logs, actual report template, or confidential metrics are included. See [PUBLIC-SCOPE.md](PUBLIC-SCOPE.md).
