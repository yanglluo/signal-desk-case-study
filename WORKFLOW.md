# A fictional review session

[Back to the case study](README.md)

Every entity, headline, excerpt, URL, and reviewer action below is invented for this document. This is a conceptual example, not a screenshot, application export, client report, or claim that this exact run occurred.

## 1. Discovery creates candidates

The example uses **Example Workspace** and **Example Organization**. The URLs use reserved example domains and are not operational sources.

| ID | Fictional headline | Example source | Initial condition |
| --- | --- | --- | --- |
| A | Example Organization opens a training center | `https://news.example.com/story-a` | Readable invented text available |
| A-repeat | Example Organization opens a training center | `https://news.example.com/story-a?utm_source=demo` | Duplicate discovery of A |
| B | Example Peer changes its service schedule | `https://news.example.com/story-b` | Readable invented text available |
| C | Example sector update | `https://news.example.com/story-c` | Headline available; body unavailable |

The example labels are explanatory and do not reproduce the application's storage schema or a client's query set.

## 2. Normalization and access checks run first

- **A-repeat** resolves to the same example placement as A after tracking-parameter normalization. Its discovery does not count as another article.
- **A** and **B** move forward with text available for analysis.
- **C** remains a follow-up item. It is not classified confidently from a headline alone.

Distinct publishers covering the same topic would be a separate story-grouping question, not automatically deleted as duplicate placements.

## 3. Suggestions must be tied to the current text

For A, the fictional text says:

> Example Organization opened a training center on Monday. The announcement describes classroom facilities and a new training schedule.

An illustrative suggestion marks the story relevant, proposes neutral sentiment, and cites a short excerpt from that invented text. If the proposed evidence were instead a sentence absent from the text, validation would reject the result or keep it unresolved for further review.

For B, the fictional text says:

> Example Peer changed its service schedule. The notice lists revised hours but does not evaluate the change positively or negatively.

The invented model suggestion calls the story negative. A reviewer changes it to neutral after checking the text. The model suggestion and the human decision remain separate records in the conceptual workflow.

These examples illustrate evidence handling. They are not sentiment benchmarks, accuracy results, or recommended judgments for real coverage.

## 4. A reviewer owns the decision

| Candidate | Illustrative human action | Consequence |
| --- | --- | --- |
| A | Approve as relevant with neutral sentiment | May enter the example report after required-content checks |
| B | Correct suggested sentiment, then approve as relevant | Report uses the human decision; original suggestion remains in history |
| C | Hold for follow-up | Does not enter official coverage merely because it was discovered |

Approval is deliberate. Neither a successful API response nor a high-confidence model suggestion constitutes editorial approval.

## 5. Report preparation checks eligibility

The reporting step selects approved relevant records and checks the fields required by the chosen report format. If a required translation or article field is incomplete, the item needs completion before report generation can proceed.

This document intentionally does not reproduce a client template, company branding, actual report sections, or full publisher text. The useful public lesson is the boundary: **candidate → evidence-backed suggestion → human decision → validated report input**.

## Failure cases worth designing for

| Failure | Expected workflow behavior |
| --- | --- |
| Source times out | Record provider failure; retain progress and make retry state visible |
| Article body is inaccessible | Preserve access state and request authorized evidence rather than invent content |
| Model emits malformed fields | Fail validation and keep the item out of automatic official use |
| Evidence quote is absent from the article | Reject unsupported evidence and require a corrected result or review |
| A batch is delivered twice | Avoid duplicate coverage while retaining useful discovery provenance |
| A user requests another workspace's record | Enforce the access boundary rather than relying on UI filtering |
| An approved item lacks required report content | Surface completion requirements instead of silently omitting the item |

The table describes design intent and inspected mechanisms, not a fresh end-to-end test result.
