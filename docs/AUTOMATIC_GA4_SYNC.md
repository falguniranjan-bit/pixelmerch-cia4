# Automatic GA4 reports

PixelMerch uses property **326562638** and filters all queries to stream **16490289573**. The storefront tag and consent workflow use measurement ID **G-1L9MGXRX2H** as before. The Data API reader uses separate, read-only service account authorization.

## Enable access

1. Sign in to [Google Cloud Console](https://console.cloud.google.com/) with an account that can manage a project. Select or create a dedicated PixelMerch project.
2. Open **APIs & Services → Library**, search for **Google Analytics Data API**, choose **Enable**. [API setup](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart)
3. Open **IAM & Admin → Service Accounts → Create service account**. Name it `pixelmerch-ga4-reader`. Copy its email. Reading an Analytics property needs GA4 property access. A broad Cloud project role is unnecessary. [Service account guide](https://cloud.google.com/iam/docs/service-accounts-create)
4. In [Google Analytics](https://analytics.google.com/), open PixelMerch property **326562638**, then **Admin → Property access management → + → Add users**. Enter the service account email and grant **Viewer**. Use property-level access. [GA4 access management](https://support.google.com/analytics/answer/9305587)
5. Prefer [Workload Identity Federation for GitHub Actions](https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines). Enable Security Token Service, IAM Service Account Credentials and IAM APIs in the Cloud project. Create an OIDC workload identity pool and provider with issuer `https://token.actions.githubusercontent.com`. Map `google.subject=assertion.sub` and `attribute.repository_id=assertion.repository_id`. Set the provider condition below.
6. Grant `roles/iam.workloadIdentityUser` on the dedicated service account to `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/attribute.repository_id/1480506323`. The condition restricts the grant to the main-branch Pages workflow.
7. In [Actions variables](https://github.com/falguniranjan-bit/pixelmerch-cia4/settings/variables/actions), set `GA4_WIF_PROVIDER` to `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/providers/PROVIDER_ID`, and `GA4_READER_EMAIL` to the reader account email. Set `GA4_PROPERTY_ID` and `GA4_STREAM_ID` if the verified identifiers differ from the defaults above. Keep the existing storefront measurement variable. Set `GA4_AUTO_SYNC` to `true` after setup. Keyless authentication uses no repository secret.
8. If federation is unavailable and your organization permits keys, create a JSON key for the same reader and enter it directly in [Actions secrets](https://github.com/falguniranjan-bit/pixelmerch-cia4/settings/secrets/actions) as `GA4_SERVICE_ACCOUNT_JSON`. Leave `GA4_WIF_PROVIDER` unset. Keep the key out of this chat, workspace, commits and submission package.
9. Open [Deploy PixelMerch to GitHub Pages](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/workflows/pages.yml), select **Run workflow** on **main**, and leave the skip option unchecked. Verify the sanitize and deploy steps, then check the reporting window and last successful sync in the public dashboard.

```text
assertion.repository_owner_id == '348620268' &&
assertion.repository_id == '1480506323' &&
assertion.ref == 'refs/heads/main' &&
assertion.workflow_ref == 'falguniranjan-bit/pixelmerch-cia4/.github/workflows/pages.yml@refs/heads/main'
```

## Reporting scope and refresh

- **Processed GA4** covers the previous 28 complete days through yesterday in the GA4 property time zone. Google may take time to process recent events. The report window includes days before collection started when applicable. Add the actual activation date to academic interpretation. Average engagement time is foreground engagement seconds divided by active users. Daily users are distinct within each day and cannot be summed into period totals.
- **GA4 Realtime snapshot** uses the supported 30-minute window at sync, with active users, page/screen views, total event count and a breakdown for selected events. The public page shows the snapshot time. Twice-hourly Actions scheduling and deploy caching can delay updates, so there is no continuously updating live feed. Click **Run workflow** for an on-demand attempt. [Realtime Reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runRealtimeReport) · [GitHub scheduling](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
- **Data minimization.** Reports are scoped to the stream. Unknown traffic sources are grouped under Other source. Only known marketing campaign labels and selected storefront event names appear. The job omits personal dimensions, search terms, page paths, payment data and credentials. Thresholded, sampled or cardinality-limited processed reports are flagged and omitted. Ordered user funnel exports remain available through CSV.
- **Failure and fallback.** If a sync fails, the workflow stops before publishing, leaving the previous public deployment available. A 401/403 commonly requires checking API activation, the workload identity configuration or fallback key, and Viewer access. If keys are blocked or genuine reports have not processed yet, follow [CSV publication instructions](ACTUAL_ANALYTICS_SUBMISSION.md). Commit the reviewed manual aggregate to `public/data/ga4-aggregate.json`, then dispatch Pages with **Publish manual CSV snapshots without calling GA4** checked. This publishes the manual CSV snapshot and carries forward the last valid automatic snapshot. A local preview is visible only in the browser that imported it.

Scheduled runs are disabled until **GA4_AUTO_SYNC** is **true**. To pause them, set it to **false**. Revoke an unused or compromised key in Google Cloud and remove or replace the GitHub secret.
