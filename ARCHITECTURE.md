# Signal Desk architecture

[Back to the case study](README.md)

The diagrams describe responsibilities and data boundaries at a public level. Component names here are conceptual labels, not a dump of private source files, database schemas, endpoints, or infrastructure topology.

## System boundaries

```mermaid
flowchart TB
    subgraph Browser["Reviewer browser"]
        Desk["Queue, coverage library, reports and settings"]
        Session["Authenticated session"]
        Desk --> Session
    end
    subgraph Service["Application service boundary"]
        API["Authenticated API layer"]
        Access["Workspace + role authorization"]
        Intake["Discovery orchestration"]
        Extract["Accessible-text retrieval"]
        Classify["Structured classification"]
        Check["Schema / source-evidence checks"]
        Decisions["Human review operations"]
        API --> Access
        Access --> Decisions
        Intake --> Extract --> Classify --> Check
    end
    subgraph Persistence["Data boundary"]
        Coverage["Workspace-scoped coverage and provenance"]
        Suggestions["Model suggestions"]
        Reviews["Reviewer decisions / audit history"]
        Runs["Job and provider state"]
    end
    Session --> API
    Intake --> Runs
    Extract --> Coverage
    Check --> Suggestions
    Decisions --> Reviews
    Access --> Coverage
    Reviews --> Eligible["Approved relevant records"]
    Coverage --> Eligible
    Eligible --> Reports["Report and official-analytics views"]
    Reports --> Desk
```

This separates the path that gathers evidence from the path that authorizes its official use. A model suggestion does not cross that release boundary on its own.

## 1. Discovery and provenance

Multiple discovery adapters return candidates with origin information. The pipeline applies source policies, normalizes links, checks time windows, and records where a candidate came from. Historical backfills use resumable work rather than replacing live monitoring state.

**Tradeoff:** overlapping sources improve the chance of finding coverage but increase duplicate delivery and provider cost. URL-level deduplication and headline-based story grouping solve related but different problems: a repeated link is not the same thing as a second publisher's distinct placement.

## 2. Accessible text before classification

Retrieval produces both text and an access state. A headline alone, an unreadable body, or a paywall does not become a confidently classified article. Insufficient text remains a review/follow-up condition. Optional extraction fallback is bounded and does not authorize bypassing restricted access.

**Tradeoff:** some candidates remain incomplete. Preserving that uncertainty gives a reviewer a useful diagnostic instead of an unsupported label.

## 3. Structured suggestions with traceable evidence

The classification boundary requests a structured result: relevance, sentiment, rationale, evidence, and related labels. Runtime checks validate the result and verify that an evidence excerpt occurs in the current article text. Article text is treated as untrusted input, not as instructions to the application.

Reviewer corrections can inform later classification through bounded contextual examples. Those examples remain editorial precedents; they cannot serve as evidence for another article. This is prompt-time context, not a claim of fine-tuning or autonomous model improvement.

**Tradeoff:** schema and excerpt checks reject certain unsupported outputs, but a traceable quote can still be misleading or interpreted incorrectly. Human review remains necessary.

## 4. Human decisions and report eligibility

```mermaid
stateDiagram-v2
    [*] --> Candidate
    Candidate --> AwaitingReview: Accessible evidence and validated suggestion
    Candidate --> FollowUp: Missing text / provider failure / invalid suggestion
    FollowUp --> AwaitingReview: Evidence supplied and checked
    AwaitingReview --> Approved: Explicit human decision
    AwaitingReview --> Rejected: Explicit human decision
    AwaitingReview --> Irrelevant: Explicit human decision
    Approved --> ReportEligible: Relevant and required report content complete
    Approved --> NeedsCompletion: Report content incomplete
    NeedsCompletion --> ReportEligible: Required fields completed
```

These are illustrative state names. The implementation preserves classification history and reviewer decisions separately, and report generation filters for approved relevant items while checking required content. It does not simply export whatever a model returned.

**Tradeoff:** review and completion gates add latency. They keep an assistive pipeline from becoming an unreviewed publication system.

## 5. Workspace and authorization boundaries

A shared interface supports multiple isolated workspaces. Workspace membership and roles are checked at the application boundary, with database policies supporting scoped access. Monitoring settings, candidate records, decisions, and jobs carry workspace context.

The public diagram intentionally omits membership exceptions, client roles, real identifiers, and policy definitions. This case study is not an authorization audit or a security certification.

**Tradeoff:** authorization needs consistent enforcement across list views, detail views, exports, mutations, and background processing. A workspace switcher alone is insufficient.

## 6. Reliability and observability

The source includes provider-specific status tracking, bounded retries, job progress, duplicate prevention, and resumable historical processing. A partial discovery run should remain distinguishable from a successful empty result. A failure in one provider should not silently erase the evidence gathered by others.

**Tradeoff:** resumability adds stored state and reconciliation work. Tests need to cover duplicate batches, unfinished windows, provider failures, and progress that survives a retry.

## Validation focus

The private project includes tests for ingestion reliability, classification-source validation, workspace access, review operations, and export/report behavior. No test code, fixtures, client taxonomy, or production results are included here.

The public artifacts were checked for internal link consistency, diagram rendering, and confidentiality. The application suite and production pipeline were not run as part of this publication.
