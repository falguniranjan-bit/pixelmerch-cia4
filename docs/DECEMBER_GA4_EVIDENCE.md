# December GA4 evidence

The owner supplied six exports for 1–8 December 2026 from the existing GA4 property displayed as Akash. The dashboard release uses the existing property 326562638, stream 16490289573 and measurement ID G-1L9MGXRX2H. The capture date is unavailable for the GA4 exports. The report filter is All Users. The December snapshot replaces the earlier, overlapping capture.

| Source | Reporting grain | Use |
| --- | --- | --- |
| Traffic_acquisition_Session_primary_channel_group_(Default_channel_group).csv | Session channel | Sessions, engaged sessions, engagement and events |
| 03_user_acquisition.csv | First-user channel | Total, new and returning users and engagement |
| 04_pages_and_screens.csv | Page path and screen class | Base-path views and average engagement per active user |
| 05_events.csv | Event name | Counts and users associated with each event |
| 06_device_category.csv | Browser | Browser users, events and engagement |
| 07_landing_page.csv | Landing page | Sessions, user metrics, average session engagement and revenue |
| Reports snapshot screenshot | Visible top titles and session source / medium | Partial top-title list and five acquisition rows |
| Traffic acquisition screenshots | Duplicate views of same channel report | Corroboration only |

Run `python scripts/build-december-ga4.py PATH_TO_PRIVATE_EXPORTS` from the repository root. The script validates metadata, dimension labels and reconciliations before writing the public aggregate. Source-medium and top-title rows are transcribed from the Reports snapshot. The CSVs and original screenshots remain private. The attachments did not include a separate Realtime overview screenshot. No Realtime numbers were added from the brief.

Direct and Organic Social each recorded six sessions. Codex automation appears explicitly in one session. Other sessions cannot be classified by human status from their source. The browser report cannot establish device shares. Event-specific users can overlap and the event export cannot establish sequence or conversion. Simulated checkout events are not commercial purchases. The two engagement denominators are active users (98.8 seconds) and sessions (65.87 seconds). The Reports snapshot displays 1m 38s. No customer-level data or city breakdown is published.
