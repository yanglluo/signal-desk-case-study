# Signal Desk

### From scattered media coverage to a human-reviewed briefing.

Signal Desk is a private media-monitoring application that brings article discovery, evidence-based AI suggestions, editorial review, and report preparation into one workflow.

The core engineering problem is keeping a useful automation pipeline moving without confusing a discovered article, a model suggestion, and a human-approved coverage item.

**Engineering case study by [Yang Luo](https://github.com/yanglluo)** · [Portfolio](https://povhiringyang.vercel.app/) · [Architecture](ARCHITECTURE.md) · [Fictional walkthrough](WORKFLOW.md)

> **Public documentation only.** The application implementation remains private. All examples in this repository are invented. No company code, client names, production screenshots, real coverage, internal URLs, or operating configuration are included.

## The workflow

```mermaid
flowchart LR
    Sources["News / RSS / public-source discovery"]
    Intake["Normalize, filter and deduplicate"]
    Text["Retrieve accessible article text"]
    Suggest["AI relevance / sentiment suggestions"]
    Validate["Validate structure and evidence"]
    Review["Human review queue"]
    Approved["Approved relevant coverage"]
    Output["Reports, search and official analytics"]
    Sources --> Intake --> Text --> Suggest --> Validate --> Review
    Text -->|"Unavailable / insufficient text"| Review
    Validate -->|"Invalid result: retain for follow-up"| Review
    Review -->|"Explicit approval"| Approved --> Output
    Review -->|"Reject / irrelevant"| History["Decision history"]
```

The stages are a public conceptual summary, not a reproduction of private job configuration or client editorial rules.

## Why build a shared desk?

A monitoring task spans discovery feeds, publisher pages, classification notes, reviewer decisions, and report documents. That creates several failure modes: duplicate links can crowd the queue, inaccessible text can lead to weak judgments, and an unreviewed model label can accidentally be treated as official coverage.

Signal Desk separates those responsibilities. Automation finds and organizes candidates; reviewers decide what belongs in the briefing. A shared application supports separate workspaces so one team's monitoring terms, placements, and review history are not silently mixed with another's.

## Engineering highlights

| Problem | Approach | Why it matters |
| --- | --- | --- |
| Discovery depends on unreliable sources | Combine discovery adapters with bounded retries, per-provider status, and resumable historical jobs | A degraded provider can remain visible without presenting an incomplete run as complete |
| Repeated links consume review time | Normalize URLs and track discovery provenance; use separate story-clustering logic for related coverage | Distinguishes duplicate placements from distinct publications covering the same story |
| Model output may look plausible without support | Request structured classification and validate quoted evidence against the current article text | An explanation cannot borrow its evidence from a different article or a prior reviewer example |
| Editorial judgment must remain explicit | Persist model suggestions separately from human decisions; restrict official reports to approved relevant records | Keeps assistance, judgment, and release eligibility distinct |
| Several workspaces share one system | Scope access, monitoring, records, and review operations by workspace with role-aware API/database controls | Isolation is a system boundary rather than a sidebar-only filter |
| Reviewers need consistent output | Generate reports from eligible records and validate required content before export | A missing translation or incomplete approved item can block output instead of disappearing silently |

## Architecture at a glance

```mermaid
flowchart TD
    UI["React + TypeScript review interface"]
    API["Authenticated serverless APIs"]
    Auth["Authentication + workspace / role checks"]
    Store["PostgreSQL: coverage, suggestions, decisions and job history"]
    Jobs["Scheduled discovery / resumable backfills"]
    Providers["Discovery and public-page retrieval adapters"]
    AI["Structured AI classification"]
    Guard["Runtime schema + article-evidence validation"]
    Export["Approved-only report / export generation"]
    UI --> API
    API --> Auth --> Store
    Jobs --> Providers --> AI --> Guard --> Store
    Store --> UI
    UI --> Export
    Store --> Export
```

**Implementation stack:** React · TypeScript · Vite · serverless API functions · Supabase Auth/PostgreSQL · OpenAI structured responses · document/CSV generation · Vitest. This is a high-level description of the inspected private project, not a deployment recipe or a claim about its current production configuration.

[Read the system boundaries, data flow, and tradeoffs →](ARCHITECTURE.md)

## A concrete example without client data

The [fictional walkthrough](WORKFLOW.md) follows an invented article through discovery, duplicate handling, evidence validation, reviewer correction, and report eligibility. It also shows why an article with insufficient text stays unresolved.

| Candidate | Pipeline outcome | Official report eligibility |
| --- | --- | --- |
| Example Organization opens a training center | Reviewer inspects the fictional text and approves the item | Eligible only after approval and report validation |
| Same article with tracking parameters | Recognized as a duplicate discovery of the same placement | Does not become a second coverage item |
| Example Peer changes its service schedule | Suggested label corrected by a reviewer | Uses the human decision, preserving the suggestion separately |
| Example sector update with no readable body | Insufficient evidence; held for follow-up | Not eligible as approved coverage |

All titles, excerpts, entities, and URLs in that example were written for this case study. They are not anonymized production records or copied publisher content.

## What this work demonstrates

- Building a workflow that crosses ingestion, asynchronous processing, reviewer UX, persistence, and document output.
- Treating AI output as structured, fallible input with a human release boundary.
- Designing for duplicate delivery, partial provider failures, resumable jobs, and incomplete article text.
- Separating workspace authorization, model history, reviewer decisions, and official reporting state.
- Making operational uncertainty visible instead of replacing failures with silent demo data or guessed evidence.

## Evidence and limits

This narrative was checked against private source modules for ingestion, evidence validation, workspace access, review decisions, and report generation. The project includes automated tests around those areas; publishing this documentation did not rerun the application suite, trigger live monitoring, access production data, or verify a current deployment.

No client counts, saved-time estimates, sentiment-accuracy percentages, throughput figures, or revenue outcomes are claimed. Those require separately authorized measurements and context.

The diagrams simplify implementation details. They do not establish perfect tenant isolation, complete discovery recall, universal publisher access, or model correctness. [Public scope and confidentiality boundary →](PUBLIC-SCOPE.md)

## Explore

- [Architecture and engineering tradeoffs](ARCHITECTURE.md)
- [Synthetic workflow and review example](WORKFLOW.md)
- [What is included and intentionally private](PUBLIC-SCOPE.md)
- [Yang Luo's portfolio](https://povhiringyang.vercel.app/)

This repository is a case study, not the Signal Desk application. It contains no runnable company implementation, customer dataset, production credentials, or report template from a client engagement.
