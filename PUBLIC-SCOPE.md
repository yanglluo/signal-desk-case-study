# Public scope and confidentiality

[Back to the case study](README.md)

## What this repository contains

- A newly written, generalized account of Signal Desk's workflow and engineering decisions.
- Conceptual workflow, architecture, and review-state diagrams.
- Entirely fictional headlines, entities, article text, URLs, and reviewer actions.
- A new standalone synthetic simulator and its own public reproducible checks; no reuse of company application source or client data.
- A high-level technology summary supported by the inspected private implementation.

## What stays private

- Company application source code, build artifacts, source maps, tests, Git history, and dependency lockfiles.
- Client identities, account memberships, contacts, monitoring terms, taxonomies, source policies, and commercial arrangements.
- Real coverage records, publisher excerpts, licensed articles, reviewer decisions, feedback examples, reports, and analytics.
- Production or staging URLs, project identifiers, database schemas, migrations, API routes, credentials, environment configuration, logs, and deployment details.
- Original screenshots, client-branded templates, and operational metrics.

This case study uses fresh explanatory text and fictional examples rather than redacted company screenshots or copied-and-renamed records. There is no hidden production dataset behind the example tables.

## Boundaries on the claims

The case study was grounded in a read-only review of private source and documentation. It does not claim an independent security audit, measured business impact, sentiment accuracy, complete coverage recall, current deployment health, or universal extraction success.

The application source and its visibility were not changed to publish this repository. No live ingestion job, production database write, editorial approval, client notification, or official report distribution is part of this publication.

## Repository inventory

The proposed public package contains four Markdown documents and an independent synthetic demo:

| File | Purpose |
| --- | --- |
| [README.md](README.md) | Recruiter-facing overview, workflow, engineering highlights, and architecture summary |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System boundaries, tradeoffs, and conceptual review states |
| [WORKFLOW.md](WORKFLOW.md) | Invented example showing discovery, evidence, human review, and report eligibility |
| [PUBLIC-SCOPE.md](PUBLIC-SCOPE.md) | Publication boundary and artifact inventory |
| [demo/index.html](demo/index.html) | Newly authored browser-only simulator using invented records and a scripted classifier |
| [demo/test-engine.cjs](demo/test-engine.cjs) | Reproducible checks for the public simulator, not private application tests |
| [demo/TEST-RESULTS.txt](demo/TEST-RESULTS.txt) | Synthetic simulator-only results |

The repository is not a runnable release of the private Signal Desk application. The independent demo is runnable locally, but it cannot connect to the private application, make a live model call, access a source feed, or reproduce a client engagement. Its counts, evidence excerpts, organizations and outcomes are entirely invented. The browser workspace filter is illustrative only; it does not establish authentication or server-side authorization.
