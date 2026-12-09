# APEX Motors

A responsive luxury vehicle showroom with searchable inventory, comparison and local viewing-request demos.

An independent, AI-assisted frontend demonstration built with **HTML, CSS and vanilla JavaScript**. No framework, build step, backend or API keys are required for the application. Optional visitor analytics is configured separately.

**Live demo:** [APEX Motors](https://kwondongha0219-dev.github.io/apex-motors/)

Published from `main / (root)` on GitHub Pages. Verified December 8, 2026.

## Features

- Six illustrative vehicle listings with brand/search filters and numeric sorting.
- Vehicle detail dialogs and a persistent comparison shortlist of up to three cars.
- Validated viewing-request forms stored on the visitor’s device.
- Responsive navigation, keyboard controls, reduced-motion support and bundled photography.

## Run locally

Open `index.html` directly, or run a local server from the repository root for consistent browser storage:

```sh
python3 -m http.server 8081 --bind 127.0.0.1
```

Open <http://127.0.0.1:8081>. Stop the server with Ctrl+C. Python is an optional preview convenience, not a deployed dependency.

## Tests

Optional development tests use Node.js 20 or newer; visitors do not need Node:

```sh
node --test tests/*.test.cjs
```

The suite covers application logic, storage recovery and deployment integrity without installing packages. See [validation notes](docs/VALIDATION.md) for results and scope, and the [feature guide](docs/FEATURES.md) for implementation details and manual scenarios.

## GitHub Pages

This repository is ready for static branch publishing. `index.html` is at the root, asset URLs are relative and `.nojekyll` disables unnecessary Jekyll processing. No build command, custom domain, paid hosting or custom deployment workflow is needed.

To configure publishing after the initial commit/push, choose **Settings → Pages → Deploy from a branch → main → /(root) → Save**. Saving that setting publishes the site; later pushes to that branch will update it. Confirm the displayed URL in Pages settings after deployment completes.

GitHub Free supports Pages from public repositories. Publishing makes this source and its bundled assets public. Setup reference: [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Data and demo limits

All vehicles, specifications, prices and showroom details are illustrative. Viewing requests stay in localStorage; no email is sent and no appointment is booked.

`apex-motors-v1` (comparison) and `apex-viewing-request` (the latest locally entered request). A request may contain the visitor’s name and email; those are never part of this repository or sent to a server. Clear the second key or site data to remove that request.

Browser data is local to the origin and is not included in the repository. All three project sites on the same GitHub Pages hostname share an origin; their storage keys are separate. Moving from localhost to Pages starts a separate storage context. These are independent demonstrations, not isolation boundaries for sensitive accounts.

## Project structure

- `index.html`
- `styles.css`
- `app.js`
- `assets/`
- `tests/`
- `docs/`
- `.nojekyll`

## Assets and attribution

Photography is bundled from Unsplash and remains subject to its [license](https://unsplash.com/license). Sources are listed in [asset credits](assets/SOURCES.txt). Images are representative, not verification of a vehicle’s trim, year or condition.

A source-code license has not been selected; third-party asset terms remain separate. This project is a portfolio/learning demonstration, not a claim of unaided authorship or a production service.

## Visitor statistics

Cloudflare Web Analytics is configured for this project. Counts begin with this installation; past visits cannot be recovered. See [analytics setup and privacy details](docs/ANALYTICS.md). The free application works when tracking is disabled or blocked.
