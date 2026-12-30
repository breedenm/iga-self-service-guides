# Prompt: build the user and admin guide

Paste everything below the line into a new Claude Code session started in `~/Development/bmhcc/iga-self-service-guides/`.

---

Build a user and admin guide for **Access Self-Service**, an identity governance (IGA) web app. This folder is a new, separate project for the guide. The app itself is in `~/Development/bmhcc/iga-self-service`.

## What the app is

People use it to request access to applications and shared resources, approve requests, and review who has access. Administrators use it to manage the catalog, policies, reviews, sign-in and email. Behind the scenes, every entitlement is a membership in an on-premises Active Directory group, and AD is the only identity source. The app is currently a working **demo**: it runs in the browser, keeps its data in the browser, and simulates AD and Microsoft Entra ID.

## Rules

- **Treat the app repo as read-only.** Read it to learn how the app works, and run it to take screenshots, but never edit, commit or reset anything in it. It has uncommitted work.
- **Sources of truth**, in this order:
  1. the code: `src/pages`, `src/components` and `src/domain`
  2. `README.md`: its features section and its 25-step demo script
  3. the in-app help: `src/components/GettingStarted.tsx` (the tour) and `src/components/PageGuide.tsx` (the **i** how-to on each page)
  4. `docs/production-overview.md` and `docs/production-readiness-prompt.md`, for context only

  `docs/security-assessment.md` is background only. Don't copy it into the guide.
- **Describe what the app does today.** Mark anything demo-only, such as the persona switcher, *Demo → Advance days*, *Simulate AD change* or the simulated Entra sign-in, as demo-only. Keep it out of the main instructions, or put it in a separate "Using the demo" section.
- **Write for two audiences:**
  - **Everyone:** plain language, task-based ("Request access", "Approve a request", "Review access"). Don't mention AD groups, because end users think in applications and resources.
  - **Administrators:** they can use IAM terms (entitlement, SoD, birthright, drift), but still explain each one once.
- **Writing style:** short sentences, one task per page where possible, numbered steps, and a "what happens next" note after each task. Use the app's exact labels for buttons and pages.
- **Never include** patient information, real people's names or real company details. Use the demo's fictional people and data.
- **Git:** run `git init` here. Commit only when I ask.

## Step 1: confirm the tooling with me first

Recommend an open-source, Markdown-based documentation site generator, explain the choice in a few lines, and wait for my answer before you scaffold anything. My leaning is **Docusaurus** (MIT). Reasons:
- plain Markdown
- separate sidebars for the user guide and the admin guide
- admonitions for notes and warnings
- local search via a plugin
- docs versioning, so the guide can follow app releases
- it builds to static files that can be hosted anywhere, including a Docker nginx image like the app's

Also compare **VitePress**, which is lighter, and **Material for MkDocs**. Check Material for MkDocs' current maintenance status before recommending it. Node 26 and Python 3.15 are installed.

## Step 2: propose the structure

Outline the whole guide and let me adjust it before you write content. As a starting point:

- **Getting started:** signing in, the home page, the getting-started tour, the **i** help on each page, light and dark mode.
- **User guide:**
  - requesting access (search, *Available to request*, why items are locked, the cart, requesting for someone else)
  - My access (end dates, *Automatic* access, *Under review*)
  - My requests (batches, cancelling)
  - Approvals (checks before approving, *Approve all*, the daily summary email)
  - Access reviews (keep or revoke, the *Check* flag, mover reviews for managers, deadlines)
  - Out of office
  - the emails you may receive
- **Admin guide:**
  - roles and permissions, and four-eyes changes (*Pending changes*, step-up re-authentication)
  - Directory and user pages, legal holds
  - Applications (icons, owners, delegates)
  - Entitlements (risk, approval chains, eligibility, maximum duration, leaver overrides)
  - Birthright rules
  - SoD policies and exceptions
  - Review schedule (default and per-application schedules, Critical-risk access always reviewed, authority and birthright reviews, the overdue policy)
  - Leavers and movers
  - AD drift
  - AD connection (scope, attribute mapping, custom attributes and value types, protected groups, sync)
  - Sign-in (Entra ID OIDC, break-glass accounts and custodians)
  - Email
  - Branding
  - the Audit log and exports
- **Reference:** a glossary, a permissions-by-role table, a list of email notifications, and the audit actions.
- **Using the demo:** personas, the demo clock and simulations, resetting demo data.

## Step 3: build it

Write the content section by section. After each section, check it against the code. Add screenshots after the text is settled.

## Screenshots

1. Run the app from its own folder: `npm run dev`, or `npm run build && npx vite preview --port 4174`. Stop any server you start when you're done.
2. `tools/screenshot-driver.mjs` drives headless Microsoft Edge over CDP:
   ```
   node tools/screenshot-driver.mjs <url> <outPrefix> 'js:<expression>' 'wait:<ms>' 'shot:<name>' ...
   ```
   It prints any console errors.
3. **Choose a persona** before loading the page. For example, to be the Global Administrator:
   ```
   js:localStorage.setItem("iga-demo-session", JSON.stringify({state:{userId:"u01",method:"demo",signedInAt:Date.now(),lastActivityAt:Date.now()},version:0}))
   ```
   Personas: `u05` requester (AP clerk), `u04` manager and Finance app owner, `u07` Finance delegate, `u03` Finance app owner, `u13` nurse manager (on behalf of), `u18` Global Reader (auditor), `u29` compliance (SoD exceptions), `u27` helpdesk, `u28` Access Administrator, `u01` Global Administrator.
4. **Dismiss the getting-started tour** by clicking its *Skip* button.
5. Save images under `static/img/<section>/`, and use the same light theme for all of them unless a page is about dark mode.

## Done when

- The site builds without broken links.
- Search works.
- Every page and every admin area of the app is covered.
- A README explains how to run, edit and publish the guide.
