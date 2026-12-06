# Playwright TypeScript Testing

[![CI - Playwright Tests](https://github.com/danielcorrea96/PlaywrightTypescriptTesting/actions/workflows/playwright-ci.yml/badge.svg)](https://github.com/danielcorrea96/PlaywrightTypescriptTesting/actions/workflows/playwright-ci.yml)
[![Test report](https://img.shields.io/badge/report-GitHub%20Pages-2ea44f)](https://danielcorrea96.github.io/PlaywrightTypescriptTesting/)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-20%20%7C%2022-339933?logo=nodedotjs&logoColor=white)

End-to-end UI test suite for **EAEmployee** ([eaapp.somee.com](https://eaapp.somee.com)), a public
employee-management demo app. It covers login, registration, password recovery, employee CRUD,
search and filters, pagination and the dashboard, using **Playwright Test** with **TypeScript**,
the **Page Object Model** and custom **fixtures**, and runs on every push in **GitHub Actions**.

## Goal

Show a maintainable, CI-ready Playwright setup for a real web app:

- Page objects that hide selectors from the tests, and a `loggedInPage` fixture for authenticated flows.
- Configuration and credentials read from environment variables, never hard-coded.
- A pipeline that type-checks, runs the suite, keeps traces/videos of failures and publishes the HTML report.

## Tech stack

| Area | Tool | Version |
| --- | --- | --- |
| Test runner and browser automation | [@playwright/test](https://playwright.dev) | 1.65 |
| Language | TypeScript (strict) | 5.9 |
| Runtime | Node.js | 20 or 22 (CI uses 22) |
| Config | dotenv | 17 |
| CI and report hosting | GitHub Actions + GitHub Pages | — |

## Test report

The HTML report of the latest run on `main` is published at
**https://danielcorrea96.github.io/PlaywrightTypescriptTesting/**. Each CI run also keeps it as the
`playwright-report` artifact, with screenshots, videos and traces of any failed test.

![Playwright HTML report](docs/images/playwright-report.png)

## Project structure

```
.
├── .github/workflows/playwright-ci.yml  # CI: type check, tests, report artifact, GitHub Pages
├── docs/
│   ├── REQUIREMENTS.md                  # Product requirements of the app under test
│   ├── TEST-PLAN.md                     # Test plan with Given/When/Then scenarios
│   ├── REPORTING.md                     # How CI reporting works
│   └── ai/                              # Prompt and skill used to draft the docs with AI
└── employee_automation/
    ├── config/env.ts                    # Reads BASE_URL and admin credentials from the environment
    ├── tests/
    │   ├── pages/                       # Page objects (Login, Employee, Dashboard, ...)
    │   ├── fixtures/authFixture.ts      # `loggedInPage` fixture
    │   ├── helpers/
    │   └── <feature>/*.spec.ts          # auth, registration, forgot_password, employee, search, pagination, dashboard
    ├── .env.example
    ├── playwright.config.ts
    └── package.json
```

## Run locally

Requirements: Node.js 20 or 22 and npm.

```bash
cd employee_automation
npm ci
npx playwright install --with-deps chromium

cp .env.example .env   # then fill in ADMIN_USERNAME and ADMIN_PASSWORD
npm test               # run the whole suite headless
```

The demo app shows its admin account on the login page; put it in `.env`.

Other useful commands:

| Command | What it does |
| --- | --- |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Open Playwright UI mode |
| `npx playwright test tests/auth` | Run one folder or file |
| `npm run typecheck` | Type-check the project with `tsc` |
| `npm run report` | Open the last HTML report |

## Run in CI

[`.github/workflows/playwright-ci.yml`](.github/workflows/playwright-ci.yml) runs on every push and
pull request to `main`, weekly on Mondays (to catch changes in the app under test) and on demand.
It installs dependencies with `npm ci`, type-checks, installs Chromium, runs the suite and:

- uploads the HTML report as the `playwright-report` artifact,
- writes a short summary to the run page,
- on `main`, publishes the report to GitHub Pages.

The admin credentials come from the repository secrets `ADMIN_USERNAME` and `ADMIN_PASSWORD`.

## About the app under test

`eaapp.somee.com` is a free public demo, so tests that create or edit data share it with other
users, and the site can be slow or briefly down. The suite uses unique data per run and CI retries
a failed test once. More detail in [docs/TEST-PLAN.md](docs/TEST-PLAN.md).

## More docs

- [SETUP.md](SETUP.md): setup and troubleshooting
- [CONTRIBUTING.md](CONTRIBUTING.md): conventions for new tests
- [docs/REPORTING.md](docs/REPORTING.md): how CI reporting works

## License

[MIT](LICENSE)
