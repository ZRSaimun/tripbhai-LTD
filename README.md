# Trip Bhai — Travel, visa and UK support

Trip Bhai is the public brand of **TRIP BHAI LTD**, a UK private limited company (company no. **16286072**). The company is recorded as active and its registered office is **53 Blenheim Road, London, England, E6 3EG**. The customer-facing site is currently published at [beyond-travel-portfolio.saintblue022.chatgpt.site](https://beyond-travel-portfolio.saintblue022.chatgpt.site).

This repository contains the full application source: public marketing pages, the client portal, staff workspace, Cloudflare Worker API, D1 schema and migrations, private R2 document handling, and supporting assets. See [the recovered project context](docs/PROJECT_CONTEXT.md), [current company research](docs/agency-sources.md), and the [implementation handover](docs/UPGRADE-HANDOVER.md).

## Confirmed public content

- Customer contact: [tripbhaiofficial@gmail.com](mailto:tripbhaiofficial@gmail.com) · [+44 7514 718031](tel:+447514718031).
- Owner-supplied public profiles: ZR Saimon — Founder; Riazul Iqbal Feroz — Dubai Country Manager; Umme Sumaiya — Director, Client Relations; Aumlanul Abrar — Director of UK Operations & Technology.
- Four named team profiles are present. The fifth remains unpublished until real details and an approved photograph are supplied. Public job titles do not grant staff permissions.
- The registered office and the Google Maps listing are displayed separately. The map listing is not presented as a confirmed walk-in office; visitors are asked to confirm an appointment and location first.
- The public visa-story gallery stays empty unless a story has client permission, a reviewed redacted asset and deliberate approval. This repository contains no passport or visa-document images and makes no success-rate or guaranteed-outcome claims.

## Services and safeguards

Visit-visa enquiries, flights and personalised travel planning are the primary public services. UK immigration advice, form selection and representation remain unavailable unless the responsible adviser’s registration and permitted scope have been verified. The platform enforces this authorisation check in its service workflow. Mentoring and planned wellbeing support are not presented as legal advice or clinical care. Flight and hotel enquiries are not represented as live fares or confirmed bookings.

Initial enquiries collect only basic contact and trip details. Sensitive documents are requested separately through an authenticated case workflow. See the handover for the server-side permission model, upload scanning requirements, staff setup and other deployment dependencies.

## Development

The app uses Vinext/React with a Cloudflare Worker, D1 database and private R2 storage. The supported scripts are in `package.json`; run `npm run install:ci` to install the project's pinned dependencies. `npm run dev` starts the local development server. `npm test` runs the build and focused test suite.

Database schema: `db/schema.ts`. Migrations: `drizzle/`. Keep secrets out of source control and follow `docs/UPGRADE-HANDOVER.md` for required production configuration.

## Hosting and domain

The public website at **https://tripbhai.co.uk/** is hosted on **GitHub Pages** from this repository. The full application (client portal, enquiry backend, Worker API, D1 and private R2) stays on the separate Sites host at [beyond-travel-portfolio.saintblue022.chatgpt.site](https://beyond-travel-portfolio.saintblue022.chatgpt.site); the public site links to it for client login. GitHub Pages cannot run that backend, so the two are kept apart on purpose.

Domain configuration (set up 11 November 2026):

- **GitHub:** Settings → Pages → Source = GitHub Actions; Custom domain = `tripbhai.co.uk`; Enforce HTTPS on. `public-pages/CNAME` keeps the domain on every deploy.
- **Namecheap DNS (BasicDNS):** `A @` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `CNAME www` → `zrsaimun.github.io.`; mail settings = Email Forwarding (`info@tripbhai.co.uk` → tripbhaiofficial@gmail.com) with the SPF TXT record Namecheap adds for it.
- `www.tripbhai.co.uk` redirects to `tripbhai.co.uk` and HTTP redirects to HTTPS, both handled by GitHub Pages once the custom domain is verified.

### Updating the website

1. Edit the approved content in `scripts/build-public-site.py` (page copy, team, navigation) or the shared `public-pages/site.css` / `public-pages/site.js`. Put new photographs in `public/images/` and add them to the copy step in `.github/workflows/pages.yml`.
2. Run `python3 scripts/build-public-site.py` and commit the regenerated `public-pages/` files together with your change. (The workflow fails if the committed pages do not match the generator.)
3. Push to `main`, merge a pull request into `main`, or edit on GitHub and commit to `main`. The **Publish Trip Bhai GitHub Pages site** workflow (Actions tab) rebuilds, runs `tests/public-site.test.py` and deploys. Changes appear at https://tripbhai.co.uk/ within a minute or two of a green run.

## Privacy and source assets

`public/images/` contains the Trip Bhai logo and destination/earth imagery, not client documents. Never add unredacted passport or visa originals, client records, credentials, or private uploads to the repository. Keep private originals in the secure case store and publish only a separately redacted, permissioned derivative.

## GitHub Pages

The GitHub Pages URL serves a static public marketing site with destination controls, service information, FAQs and team profiles. A dedicated visa services page is published at `/tripbhai-LTD/visa-services/`. It does not include the full application backend. Client login, enquiries and other backend-dependent actions link to the production site at [beyond-travel-portfolio.saintblue022.chatgpt.site](https://beyond-travel-portfolio.saintblue022.chatgpt.site). The app’s Worker, D1 and private R2 services cannot run on GitHub Pages. The workflow copies only the approved public image assets into `public-pages/`; it does not deploy application secrets or client records.

To activate the URL, the repository’s Pages setting must use **GitHub Actions** as the source. If no Pages site is configured yet, an administrator must select that in repository **Settings → Pages → Build and deployment → Source**. The separate `tripbhai.co.uk` custom domain remains configured on the production Sites host.

## Public website rebuild — 11 November 2026

The public GitHub Pages website is an original, dependency-free eight-page implementation in `public-pages/`: Home, Our company, Visa enquiries, Travel planning, Our people, UK support, Visa stories and Contact. Its shared layout, CSS and JavaScript replace the former inline pages. The existing application and authenticated workflows remain separate.

Edit approved company content in `scripts/build-public-site.py`, then run `python3 scripts/build-public-site.py`. Shared presentation and behaviour live in `public-pages/site.css` and `public-pages/site.js`. The Pages workflow copies the existing approved image assets. The contact form prepares a mailto message locally; it does not send mail or store submissions. The original consented gallery remains available.

Validate with `python3 tests/public-site.test.py` after copying assets as in the Pages workflow, and `node --check public-pages/site.js`. Desktop/mobile visual testing was attempted but Chromium could not launch because this execution environment blocks its required socket operation; no visual acceptance is claimed.

The custom domain returned HTTP 404 during this work. The separate Sites custom-domain records reported pending verification/SSL. Publishing the GitHub Pages source does not itself resolve that external domain mapping. This supersedes earlier statements that the domain is already live or that the public gallery contains no visa photographs.


## Campaign activation — Trip Planner

The public homepage includes a lightweight **Find a clearer first step** planner at [tripbhai.co.uk/#trip-planner-title](https://tripbhai.co.uk/#trip-planner-title). It asks for a destination, trip purpose and preferred support, then recommends a relevant enquiry route. It is guidance only and does not make visa decisions or collect passport, bank or other sensitive information.

The planner is designed as a campaign conversion touchpoint:

- **Awareness:** destination-led questions make the service easier to understand.
- **Consideration:** the visitor receives a plain-language next step rather than a generic contact prompt.
- **Action:** the result links directly to a pre-selected enquiry route.
- **Measurement:** the front-end exposes opt-in-compatible `dataLayer` events — `tripbhai_planner_answer`, `tripbhai_planner_completed` and `tripbhai_planner_result_click`. No third-party analytics script is added by default.

Recommended campaign KPIs are planner starts, completion rate, result-click rate, enquiry starts and completed enquiries. Review these alongside qualitative feedback before making claims about conversion performance.
