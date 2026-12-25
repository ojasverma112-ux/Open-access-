# OpenAccess

A small, open-source directory of desktop software for learners, independent creators and everyday work. Find practical alternatives to paid software without creating an account or running a paid backend.

## What you can do

- Search by task, tool name or familiar commercial product.
- Filter by category and supported platform, and sort alphabetically.
- Save a personal shortlist in your browser.
- See official project links, relevant limitations and source-review dates.
- Generate a structured resource proposal as a JSON download.

Each listing describes a freely available edition; optional cloud services, store releases, support and hardware may have separate costs. Suggested alternatives cover similar tasks, not guaranteed feature parity. Third-party policies and licences apply.

## Run locally

Requirements: Python 3 to serve the site, and Node.js 22+ for tests. There are no npm dependencies, accounts, API keys or build steps.

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

Or run `npm start`. Do not open index.html directly; ES modules require an HTTP origin.

## Check the project

```bash
npm run check
```

The check parses the JavaScript modules and runs unit tests for catalogue integrity, searching, filtering, local storage, sorting, and proposal input validation.

## Data

The catalogue lives in `catalog.json`, which contains a JSON array. It is intentionally easy to extend or reuse. Look for each entry's official `source` and `checked` date; that is the date the source description was reviewed, not a guarantee of current download availability or the result of installing every app. Confirm details on the official project pages before use.

```text
index.html             Page markup
styles.css             Responsive styles
catalog.json        Resource records and category definitions
src/core.mjs           Search, saved-tool and proposal logic
src/app.mjs            Interactive page
tests/core.test.mjs    Dependency-free tests
```

## Publish

This is a static website. To host with GitHub Pages, open this repository's Settings → Pages, select 'Deploy from a branch', and choose the main branch and root folder. Wait for GitHub to report successful deployment and show the URL.

The source repository is public. A separate live website is available only after Pages or another static host is configured.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Use the resource proposal form to generate a draft or edit the catalogue directly. Submit proposals via a GitHub issue or pull request after checking official evidence. The site does not send submissions anywhere or claim that a draft has been received.

## Privacy and security

OpenAccess has no analytics, accounts, server-side submissions or tracking scripts. Saved item IDs are stored on your device in local storage. A generated proposal is downloaded to your device and not automatically published.

Report a security issue privately if a private reporting channel is available on GitHub. Do not include passwords, personal information or credentials in public issues or proposals.

## Licence

[MIT](LICENSE). Third-party product names belong to their respective owners; OpenAccess is independent and unaffiliated with the listed projects.

## Version 2

Choose a platform first. This collection includes many Linux applications from the [KDE directory](https://apps.kde.org/). Platforms are a conservative subset of available builds. Check the linked project for release status, exact licensing, hardware and OS requirements. An empty licence field means the exact licence has yet to be recorded. Offline picks refer to common local tasks after installation. Beginner picks are editorial suggestions.

Select Compare on up to three cards. Share the URL or export a text table. Use Build a toolkit to pick a goal and desktop OS. Save one kit per goal and platform in this browser, or download a checklist. Search terms and selected comparisons appear in shared URLs. Bookmarks stay local.

[Utilities](desk.html) run locally, including a basic Markdown preview and a JSON formatter using JavaScript number precision. [First projects](guides.html) walk through five common tasks.

Run browser checks with Python Playwright, Chromium and WebKit installed using `python3 tests/browser.py`. The workflow runs this after unit tests. Emulated screen sizes cannot establish physical device compatibility.
