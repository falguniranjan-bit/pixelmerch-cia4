# Continue PixelMerch on another computer

1. Complete the authorized GitHub upload. Open the actual repository in GitHub and confirm main contains package-lock.json, AGENTS.md, src, public and tests. Use the URL copied from GitHub.
2. Open [Codex](https://chatgpt.com/codex), sign in, and open Settings → Codex Cloud → Environments. Choose Create environment. Connect the appropriate GitHub account through its authorization screen and grant access to pixelmerch-cia4. Select the repository and main when prompted.
3. Name the environment PixelMerch, choose personal access, and request Node 22.12 or newer. Use `npm ci` as the install command. For browser checks on Linux use `npx playwright install --with-deps chromium`. Permit package and browser downloads during setup. The academic demo can run without environment secrets.
4. Ask setup to run `npm test`, `npx tsc -p tsconfig.json`, and `npm run build`. Review the setup result, save and publish the development environment to make it selectable in the account. Publishing the environment configures cloud development; website hosting uses the separate Pages workflow.
5. Start a chat in that environment and ask it to read AGENTS.md, PROJECT_STATUS.md and CHATGPT_HANDOVER.md, report the branch and HEAD, and run the checks. Record the environment name, SHA and results as cloud evidence. Select the same environment on the second PC. Repository documents provide the project history for the new chat.

For a local checkout on another PC, use GitHub’s **Code → HTTPS** URL in `git clone <copied-URL>`, then `cd pixelmerch-cia4`, `npm ci`, `npm run build`, `npm run dev`. The review ZIP can also be extracted to an empty folder. Browser-local receipts, consent and imported reports travel separately. Use `git pull --ff-only` for a clean checkout when the approved upstream advances. Review divergent commits before resolving conflicts.

Availability and menus depend on account/workspace permissions. The cloud environment and its checks require an authenticated account. [Official OpenAI cloud environments guide](https://learn.chatgpt.com/docs/environments/cloud-environments)
