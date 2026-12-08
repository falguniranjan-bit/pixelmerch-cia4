# PixelMerch release status

## December GA4 exports and social reporting

The published GA4 baseline now covers 1–8 December 2026 using six validated exports and the Reports snapshot. It replaces the overlapping November capture. Captured metric scopes, automation and limitations are documented in [December GA4 provenance](docs/DECEMBER_GA4_EVIDENCE.md). Actual Instagram replaces reconstructed social reporting in active dashboards. CIA 2 references remain accessible in Data methodology.


## Published analytics evidence · 8 December 2026

Published the 8 December Instagram account and seven independent content captures from SC.docx, with the reporting period marked unavailable. Published the owner-supplied GA4 screenshot transcription for 10 November–7 December as a dated baseline. Imports moved to Data methodology. Original captures remain private and the gallery uses creative-only crops. Automatic GA4 authorization remains pending.


## KPI-driven storefront redesign · 8 December 2026

Editorial storefront, lifestyle discovery, mobile cart actions and guest checkout progress are linked to historical KPI findings in Merch Intelligence. Existing GA4 identifiers, consent, commerce events, published snapshots and CSV imports are preserved. See [design rationale and measurement boundary](docs/STOREFRONT_REDESIGN.md).

The temporary viva web dataset has been removed. Dashboard web metrics require genuine GA4 snapshots or aggregate imports. The owner-reported Realtime observation remains in Data methodology.

## Automatic GA4 reporting · 8 December 2026

The owner confirmed genuine PixelMerch traffic in Google Analytics Realtime. The public dashboard supports a separately authorized, scheduled GA4 Data API snapshot. The first authenticated sync requires the owner to grant property Viewer access and configure keyless GitHub authentication or the fallback secret. Manual CSV import and publication remain available. [Setup and fallback](docs/AUTOMATIC_GA4_SYNC.md)

Version 1.0.0. Latest development date 7 December 2026. The dashboard presents actual PixelMerch GA4, actual Instagram Insights and synthetic educational sales independently. The local pre-audit backup SHA-256 is 272043C38F4F8D96B8CE792A77AD3F2ECF5F2A4B02254C4BE40A6ACB828C25FD.

| Area | Evidence-backed state |
|---|---|
| GitHub | Owner approved public source. [Repository](https://github.com/falguniranjan-bit/pixelmerch-cia4), branch main. Verified source checkpoint 821b0855c0fec8c881cb634f6d7cd3ca3668b003. For the latest release SHA, see [current main](https://github.com/falguniranjan-bit/pixelmerch-cia4/commits/main) or run `git rev-parse HEAD`. PACKAGE_MANIFEST.json inside the review ZIP records the exact exported SHA. |
| Store and BI | Eight products, three bundles and 16 analytics sections. See [actual analytics methodology](docs/ACTUAL_ANALYTICS_SUBMISSION.md). |
| QA | See [QA report](docs/QA_REPORT.md) for revised test counts, screenshots and historical source validation limits. |
| Hosting | [Storefront](https://falguniranjan-bit.github.io/pixelmerch-cia4/) and [dashboard](https://falguniranjan-bit.github.io/pixelmerch-cia4/#/analytics). [Latest deployment](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/runs/47877558041). |
| GA4 | G-1L9MGXRX2H deployed with opt-in. Public client routing verified without sending test hits. Owner Realtime and DebugView validation and genuine aggregate exports remain pending. [Instructions](docs/ACTUAL_ANALYTICS_SUBMISSION.md). |
| Cloud | Setup guide and clean-clone reproduction available. A cloud environment in the owner's account is unverified. Local chat history is outside the repository. |
| Academics | Engineering evidence, marketing drafts and methodology ready. See docs/ACADEMIC_REQUIREMENTS_CHECKLIST.csv for all 20 faculty requirements. |

**P0** — Obtain the original CIA 1 GA4 and CIA 2 synthetic exports for independent validation. Connect GA4 and prepare the owned social account if the rubric requires actual execution evidence. **P1** — Approve and post campaign assets, collect and import genuine insights, write the final report, create the pitch deck, finalize the prompt sheet and record both videos. Clarify the longer video's content with faculty. **P2** — Expand comparator coverage and test Safari, Firefox and assistive technologies. **P3** — Additional product views and longitudinal analysis after sufficient traffic. Deadline 8 December 2026.
