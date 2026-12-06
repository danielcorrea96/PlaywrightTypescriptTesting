# Setup guide

## Requirements

- **Node.js 20 or 22** (LTS). CI uses Node 22. Check with `node --version`.
- **npm 10+** (ships with Node 20/22).
- macOS, Windows or Linux, with internet access to reach `https://eaapp.somee.com`.

## Install

```bash
git clone https://github.com/danielcorrea96/playwright-typescript-testing.git
cd playwright-typescript-testing/employee_automation

npm ci                                     # install exact versions from package-lock.json
npx playwright install --with-deps chromium  # the suite runs on Chromium
```

## Configure

Settings are read from environment variables by [`config/env.ts`](employee_automation/config/env.ts).
The easiest way is a local `.env` file, which git ignores:

```bash
cp .env.example .env
```

| Variable | Required | Default | Meaning |
| --- | --- | --- | --- |
| `BASE_URL` | no | `https://eaapp.somee.com` | App under test |
| `ADMIN_USERNAME` | yes | — | Admin user name (shown on the demo's login page) |
| `ADMIN_PASSWORD` | yes | — | Admin password (shown on the demo's login page) |

If a required variable is missing, the tests that need it fail with a message that names it.

## Run

```bash
npm test                                  # whole suite, headless
npm run test:headed                       # visible browser
npm run test:ui                           # Playwright UI mode
npx playwright test tests/auth/login.spec.ts
npx playwright test --grep "login"
npx playwright test --debug               # step through with the inspector
npm run typecheck                         # tsc --noEmit
npm run report                            # open the last HTML report
```

## Output

- HTML report: `playwright-report/index.html`
- JUnit XML: `test-results/junit-results.xml`
- Screenshots, videos and traces of failed tests: `test-results/`
  (open a trace with `npx playwright show-trace <path-to-trace.zip>`)

## Troubleshooting

- **`Missing environment variable ADMIN_USERNAME`**: create `.env` from `.env.example`, or export the variables in your shell.
- **Browser not found**: run `npx playwright install --with-deps chromium` again after upgrading `@playwright/test`.
- **Timeouts**: the demo site is free hosting and can be slow. Re-run, or raise `timeout` in `playwright.config.ts`.
- **Dependency errors**: delete `node_modules` and run `npm ci`.
