# Plex

<!-- impeccable:product-schema 1 -->

Status: Gate 1 strategy approved on 2026-11-27. The first visual round was rejected as below the Korner, Padi and Deck craft level. A rebuilt Round 2 is in review; no identity direction is approved.

## Platform
Developer-facing webhook infrastructure with a web dashboard, API, and documentation. The intended first release receives webhooks, forwards received events, sends outbound events to customer endpoints, and lets developers inspect delivery attempts. The code repository is currently named `relay`; the person in charge chose **Plex** as the public brand name.

## Users
- **Primary:** Developers integrating webhook sources and destinations.
- **Likely collaborators:** Platform engineers and technical operators who investigate delivery failures and maintain integrations. This is a hypothesis to confirm.

## Product Purpose
Help developers see and control webhook flows from receipt through forwarding or outbound delivery. This describes the intended first release, not current implementation.

## Positioning
Proposed: a clear operating view for webhook flows coming in, moving across systems, and going out. Lead with visibility and control across both directions. The specific competitive edge still needs validation.

## Capabilities and Constraints
- Confirmed intent from the person in charge: receive webhooks, forward received events, and send outbound events to customer endpoints.
- The person in charge selected the leading promise **“see and control every webhook”** and first-release scope of **receive, forward, send, and inspect attempts**.
- Open: delivery guarantees; retries, replay, specific security features, hosting, and pricing. Do not imply these are implemented.
- Current repository is an early Next.js and NestJS scaffold. Marketing claims must follow implemented and planned scope separately.

## Brand Commitments
- Proposed traits: capable, clear, calm under failure, transparent, and responsive.
- Confirmed personality boundary: Plex should never feel unsafe or slow. Express trust through legible state and predictable interaction, and speed through economy and responsive motion; substantiate any public performance or security claim separately.
- Proposed visual boundaries: avoid generic connection arrows, chain-link imagery, ornamental data streams, and unverified guarantees.
- The person in charge chose **Plex** as the final name after being shown the existing Plex software brand. No colors, fonts, symbols, tagline, or references have been approved or suggested.

## Evidence on Hand
- The local `relay` package describes the project as “Webhook Delivery Infrastructure.”
- The person in charge confirmed the project, developer audience, inbound receipt, forwarding, and outbound sending.
- Primary-source category scan: Hookdeck, Svix, and Webhook Relay.
- [Plex](https://www.plex.tv/en-ca/about/privacy-legal/plex-trademarks-and-guidelines/) is an existing software brand with a [developer API](https://developer.plex.tv/) and [webhook support](https://support.plex.tv/articles/115002267687-webhooks/). The name is the user's choice; independent name clearance remains open.

## Brief Constraints and Candidate Ledger
| Item | Source | Status |
| --- | --- | --- |
| Developers are the first audience | Person in charge | Approved |
| Receive webhooks | Person in charge | Approved intent |
| Forward received webhooks and send outbound events | Person in charge | Approved intent |
| Inspect delivery attempts in first release | Person in charge | Approved intent |
| Lead with visibility and control | Person in charge | Approved |
| Never feel unsafe or slow | Person in charge | Approved boundary |
| “Plex” name | Person in charge | Selected final name; clearance open |
| Palette and typefaces | Person in charge | Open; no constraints supplied |

## Accessibility & Inclusion
Target WCAG 2.2 AA for functional interfaces, clear delivery state without color alone, keyboard navigation, and readable payloads, timestamps, and identifiers. Validate choices during route and product UI review.

## Confirmed Refinement Boundary
No visual elements have been approved or frozen.

## Stage Reviews and Decisions
2026-11-27 — Initial Gate 2 routes A/B/C were shown. The person in charge rejected their overall craft level, citing Korner, Padi and Deck. No route was selected. Round 2 rebuilds the mark, lettering, graphic grammar and applications; the agent now recommends C for deeper refinement, but the decision remains open. Barlow and Geist lack ₦/₵ and need a separate data face if selected.
2026-11-27 — Stage 0: draft brief prepared from repository evidence and the person in charge’s answers. Plex selected as the brand name; inbound receipt, forwarding, outbound sending, attempt inspection, leading promise, and personality boundary confirmed. The person in charge approved the consolidated strategy and requested three visual routes. Gate 2 route selection remains open.

## Open Decisions
0. Gate 2: review the rebuilt `branding/round-2/routes/index.html` and select or revise one of its three exploratory systems. Round 1 is retained as rejected process evidence.
1. Independent name and trademark clearance for Plex before public launch.
2. What is the initial market and delivery model: hosted, self-hosted, or both? This can remain open during early exploration but must be resolved before public product claims.
3. Which capabilities are implemented now versus planned? Current repository is a scaffold.
