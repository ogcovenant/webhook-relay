# Plex — typography candidate test

**Date:** 2026-11-27. No typefaces were supplied in the brief, so three locally available SIL Open Font License candidates were compared in [typography-test.html](../routes/typography-test.html). Their binaries are included for rendering the exploratory boards. Bundled final font selection and full license notices follow Gate 2.

| Candidate | Route use | ₦ U+20A6 | ₵ U+20B5 | OpenType `tnum` | Decision |
| --- | --- | --- | --- | --- | --- |
| Barlow Bold | A display / provisional wordmark | No | No | Yes | Strong compact structure; pair with a different data face for local currency. |
| Noto Sans Bold | B display / provisional wordmark | Yes | Yes | Yes | Most robust international coverage; less ownable as a brand face. |
| Lato Heavy | C display / provisional wordmark | Yes | Yes | Yes | Warm, familiar; tune the wordmark before final use. |

All three font files report SIL Open Font License 1.1 in their embedded metadata. `tnum` and glyph coverage were inspected with fontTools. The comparison board tests display, wordmark, metadata and stacked figures. For Route A, a final operational/data face must cover the missing currency glyphs; the board's fallback rendering is illustrative, not proof that Barlow covers them. These are candidate fonts, not approved licenses or masters.
