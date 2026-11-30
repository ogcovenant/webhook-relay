# Plex — research and collision audit

**Date:** 2026-11-27. **Status:** Research for exploratory routes; Gate 1 strategy approved. Sources are first-party product and brand pages. Findings are design judgments, not a trademark opinion or proof of product capability.

## Product and category evidence

| Reference | Problem it addresses | Transferable principle for Plex | Strict boundary | Plex touchpoint |
| --- | --- | --- | --- | --- |
| [Hookdeck basics](https://hookdeck.com/docs/hookdeck-basics) | Webhook events need routing, delivery and observability across stages. | Put state and event path in one legible sequence. | Do not copy its logo, product terms, console layout or palette. | Event detail, flow overview, docs diagrams. |
| [Svix application portal](https://www.svix.com/application-portal/) | End users need to configure endpoints and inspect deliveries. | Make destination ownership and delivery evidence obvious. | Do not borrow its portal UI or mark. | Endpoint settings, attempt history. |
| [Webhook Relay docs](https://webhookrelay.com/docs/) | Developers need forwarding and outbound gateways. | Distinguish inbound receipt, forwarding and sending in plain language. | Avoid its name, arrows and brand system. | Navigation, onboarding, product copy. |
| [Hookdeck Outpost overview](https://hookdeck.com/docs/outpost/overview) | Outbound events have several destination types. | Show the destination and attempted action, not just an abstract connection. | Do not imply destination support Plex has not built. | Outbound event detail and docs. |
| [Convoy self-host guide](https://www.getconvoy.io/blog/how-to-self-host-convoy) | Teams need to manage publishing, delivery and monitoring. | Keep setup and operations in one product vocabulary. | Do not copy its illustrations, UI or self-host claims. | Installation docs and dashboard. |

## Name and symbol collision

The user selected **Plex** as final name after being shown that [Plex has trademark guidelines](https://www.plex.tv/en-ca/about/privacy-legal/plex-trademarks-and-guidelines/), a [developer API](https://developer.plex.tv/) and [webhook support](https://support.plex.tv/articles/115002267687-webhooks/). Independent clearance is still open before public launch. Exploratory marks avoid a media play chevron, yellow on black lead palette, and media branding cues. A direct category name collision led to retiring “Relay” as the public name; [Webhook Relay](https://webhookrelay.com/docs/) already uses it.

## Visual territory and saturated patterns

The category often shows directional arrows, nodes, connected lines and status dashboards. Those are useful explanatory diagrams, but weak as proprietary symbols. Avoid standalone arrows, chain links, four-point sparkle marks and generic cloud outlines. The three exploratory routes therefore use: (A) a selected record, (B) an open modular cell, and (C) one resolved pulse. Colours are proposed, not approved. Their exact hexes were chosen for contrast and route character, not as a claim of exclusive ownership; a broader brand and trademark search remains open before production.

## Contrast roles (WCAG 2.2 calculations)

The skill's `contrast_audit.py` was run with all exploratory swatches. Selected pairings:

| Route | Body ink / paper | Ink / accent | White / deep action | Prohibited pairing |
| --- | ---: | ---: | ---: | --- |
| A | 14.79:1 | 11.63:1 | 9.77:1 | White on lime accent: 1.41:1 |
| B | 15.18:1 | 5.05:1 | 8.36:1 | White on lavender accent: 3.28:1 |
| C | 15.05:1 | 8.19:1 | 6.07:1 | White on apricot accent: 1.97:1 |

Use dark ink on bright accent fields. Deep action colours permit white labels. State uses text plus a shape/icon, never colour alone. These are token pair calculations; full UI accessibility still requires review after route choice.

## Assessment criteria

The route must communicate visibility and control, work at 16 px, support dense operational UI and developer docs, represent both inbound and outbound flow, feel trustworthy and responsive, and remain clearly distinct from the existing Plex software brand. Scores in the route overview are design judgment, not customer research.
