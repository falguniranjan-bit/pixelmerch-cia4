# PixelMerch release status

Version 1.0.0. Latest development date 2 December 2026. The original workspace had 75 portable source, configuration, asset, data, test and documentation files. Before the audit it had no Git history, remote or tracked/uncommitted distinction. The local pre-audit backup SHA-256 is 272043C38F4F8D96B8CE792A77AD3F2ECF5F2A4B02254C4BE40A6ACB828C25FD.

| Area | Evidence-backed state |
|---|---|
| GitHub | Owner approved public source. [Repository](https://github.com/falguniranjan-bit/pixelmerch-cia4), branch main. Verified source checkpoint 821b0855c0fec8c881cb634f6d7cd3ca3668b003. For the latest release SHA, see [current main](https://github.com/falguniranjan-bit/pixelmerch-cia4/commits/main) or run `git rev-parse HEAD`. PACKAGE_MANIFEST.json inside the review ZIP records the exact exported SHA. |
| Store and BI | Eight products, three bundles, 13 analytical modules, five data classes. Source/profile detail is in docs/FEATURE_INVENTORY.md and docs/DATA_AUDIT.md. |
| QA | Clean lockfile install and production build passed. 17 unit tests and 12 Playwright tests passed. Separate sweep passed 78 BI route/viewport combinations and selected BI interactions. 21 actual PNG screenshots. |
| Hosting | Live and verified on 2 December 2026 at [storefront](https://falguniranjan-bit.github.io/pixelmerch-cia4/) and [dashboard](https://falguniranjan-bit.github.io/pixelmerch-cia4/#/analytics). [Successful deployment](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/runs/46932827649) used audited commit `082537c86190b1de3bffb7f14ba1846779ee0180`. |
| GA4 | Adapter implemented. Blank example config. No owner measurement ID or GA4 receipt/collection evidence supplied. |
| Cloud | Setup guide and clean-clone reproduction available. A cloud environment in the owner's account is unverified. Local chat history is outside the repository. |
| Academics | Engineering evidence, marketing drafts and methodology ready. See docs/ACADEMIC_REQUIREMENTS_CHECKLIST.csv for all 20 faculty requirements. |

**P0** — Connect GA4, collect genuine traffic and prepare the owned social account. **P1** — Approve and post campaign assets, import real insights, write the final report, create the pitch deck, format the prompt sheet and record both videos. Clarify the longer video's content with faculty. **P2** — Expand comparator coverage and test Safari, Firefox and assistive technologies. **P3** — Additional product views and longitudinal analysis after sufficient traffic. Deadline 8 December 2026.
