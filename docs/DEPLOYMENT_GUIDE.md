# Deployment on GitHub Pages

## Local preview

1. Install Node.js 22.12 or later and npm. In the project folder run `npm ci` followed by `npm run dev`. Open the URL printed in the terminal.
2. Run `npm test`, `npm run build` and `npm run preview`. Test the preview URL, reload a product detail URL and open the analytics footer link. Install the Playwright browser with `npx playwright install chromium`, then run `npm run test:e2e` for browser checks.
3. Vite creates the static site in `dist/`. The relative asset base and hash routes support a project path such as `/pixelmerch-cia4/`. Serve the build over HTTP to preview it.

## First publication by the owner

1. After approving public release, sign in to GitHub and create a **public** repository called **pixelmerch-cia4** for free GitHub Pages hosting. Leave the new repository empty when uploading the existing local project. [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the publishing source. In **Settings → Secrets and variables → Actions → Variables**, add `VITE_GA4_MEASUREMENT_ID` for the owner's web stream and `VITE_INSTAGRAM_URL` for the approved HTTPS Instagram profile when available. Empty values permit an untracked deployment. [Publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Repository variables](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables)
3. In the local project folder, initialize Git if this folder is not already a repository. Review the staged paths and confirm that local environment files and personal report exports are excluded. For a fresh checkout use the following commands, replacing OWNER with the account name.

```sh
git init -b main
git add .
git status
git commit -m "Build PixelMerch academic storefront and analytics"
git remote add origin https://github.com/OWNER/pixelmerch-cia4.git
git push -u origin main
```

4. Open **Actions** in GitHub. After separate publication approval, select the Pages workflow, choose **Run workflow**, select main and run it. If an initial run preceded Pages enablement, rerun it after enabling the source. [GitHub custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
5. After the deployment job succeeds, copy the URL shown by the deployment environment or **Settings → Pages**. A project URL normally follows `https://OWNER.github.io/pixelmerch-cia4/`. Use the actual returned URL in the assignment.
6. Open that URL on a desktop and phone. Check the hero and all product images, a shared deep link, size selection and a completed demo order. Reload the order confirmation and review the cart. Open the dashboard, download a CSV and inspect a chart. With the approved GA4 property, exercise consent and verify Realtime and DebugView. [GA4 checklist](GA4_SETUP.md)
7. To update, edit locally, rerun tests and build, commit the intended files and push to main. Run the approved workflow to publish the update. Rebuild after changing an Actions variable because Vite reads public environment variables at build time.
8. Once the owner approves the social launch, open the intended Instagram profile in the app and use **Edit profile → Links → Add external link**. Paste the approved URL or campaign-tagged bio URL, choose a title and save. Tap the profile link from a phone and verify the landing route. Set the site's `VITE_INSTAGRAM_URL` to that profile's real HTTPS URL and rebuild.

Publication, account setup, consented real visits and social posting are owner actions. Keep a record of the public URL, deployment commit, collection window and platform settings with the final submission.

GitHub Free supports Pages from public repositories. If the repository becomes private, confirm the owner's plan supports private-source Pages, keep it private and choose an approved static host, or request explicit approval for a visibility change. A private source repository can still yield a public website. [GitHub Pages plan details](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).
