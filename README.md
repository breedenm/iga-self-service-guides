# Access Self-Service Guide

The user guide and admin guide for Access Self-Service, built with [Docusaurus 3](https://docusaurus.io/).

All people, departments and data in the guide and its screenshots are fictional.

## What's where

| Path | What it is |
|---|---|
| `docs/getting-started/`, `docs/user/` | The user guide, for everyone. No AD terms. |
| `docs/admin/` | The admin guide. IAM terms are allowed, each explained once. |
| `docs/reference/` | Glossary, permissions by role, emails and audit actions. |
| `docs/demo/` | Features that only exist in the demo app. |
| `sidebars.ts` | The four sidebars, and the order of pages in each. |
| `docusaurus.config.ts` | Site settings: title, navbar, search, link checking. |
| `static/img/<section>/` | Screenshots. |
| `tools/` | Screenshot scripts. |
| `START-HERE.md` | The brief and the writing rules. |

## Run it on your computer

You need Node.js 20 or later.

```bash
npm install
npm start
```

This opens the guide at http://localhost:3000. Pages reload as you save.

> **Note:** search only works in a production build (`npm run build`, then `npm run serve`), not in `npm start`.

## Edit the guide

1. Edit a Markdown file under `docs/`. Each page starts with a `title` and a `sidebar_position`.
2. To add a page, create the file, then add its id (the path under `docs/` without `.md`) to `sidebars.ts`.
3. Link to other pages by relative file path, such as `[Leavers](../admin/leavers/leaver-policy.md)`. The build checks every link.
4. Use the app's exact labels in **bold**. End every task with a **What happens next** note.
5. For notes and warnings, use admonitions: `:::note`, `:::tip`, `:::info`, `:::warning`.

Follow the writing rules in `START-HERE.md`.

### Draft mode

While a section isn't finished, build with `DRAFT=1`:

```bash
DRAFT=1 npm start
DRAFT=1 npm run build
```

In draft mode, sidebar entries whose page doesn't exist yet are left out, and broken links and missing images are warnings. A normal build fails on them.

## Build

```bash
npm run build     # writes the static site to build/
npm run serve     # previews build/ at http://localhost:3000
```

The build fails if any link, anchor or image is broken. If you see stale errors, run `npm run clear` and build again.

## Take screenshots

Screenshots come from the running demo app, using headless Microsoft Edge.

1. Start the app (in the app's own folder, `~/Development/bmhcc-iga-self-service`):

   ```bash
   npx vite --port 5199 --strictPort
   ```

2. Take a screenshot as a demo persona:

   ```bash
   tools/shoot.sh <userId> <app path> <output without .png> [driver steps...]
   tools/shoot.sh u05 /catalog static/img/user/catalog
   ```

   - The user ids are in [Personas](docs/demo/personas.md): for example `u05` Sam Rivera, `u28` Reese Morgan, `u01` Avery Stone.
   - Demo-only parts of the screen (persona picker, Demo menu, date badge, Simulate buttons) are hidden by `tools/hide-demo.js`. Set `DEMO=1` to keep them.
   - `H=` and `W=` set the window size, `SCHEME=dark` takes a dark-mode shot, and `TOUR=1` leaves the getting-started tour open.
   - Extra steps run in order before the shot: `'js:...'` runs JavaScript in the page, and `'wait:800'` waits in milliseconds. In `js:` steps, `ct("button","Save")` clicks a button by its exact text, and `card("text")` finds the card or row containing that text.

3. Check every screenshot by eye before you use it. Use the light theme and fictional data only.

4. Stop the app when you're done.

## Version the guide

When an app release changes how things work, freeze the current guide first:

```bash
npm run version:docs -- 1.0
```

This copies `docs/` to `versioned_docs/version-1.0/`. Keep editing `docs/` for the next release. To show a version picker, add `{ type: 'docsVersionDropdown', position: 'right' }` to the navbar items in `docusaurus.config.ts`.

## Publish

Before you publish, set `url` (and `baseUrl`, if the guide isn't at the root of its site) in `docusaurus.config.ts`. It's a placeholder now.

### As static files

Run `npm run build` and copy `build/` to any web server. Each page is built as a `.html` file, so the server must serve `/admin/email` from `admin/email.html`. The included `nginx.conf` does this.

### As a Docker image (nginx)

```bash
docker build -t access-self-service-guide .
docker run --rm -p 8080:8080 access-self-service-guide
```

The guide is then at http://localhost:8080.
