# CI and test reporting

The workflow [`.github/workflows/playwright-ci.yml`](../.github/workflows/playwright-ci.yml) runs the
suite in `employee_automation` on every push and pull request to `main`, weekly on Mondays and on demand.

## Where to see results

| Where | What |
| --- | --- |
| [GitHub Pages](https://danielcorrea96.github.io/playwright-typescript-testing/) | HTML report of the latest run on `main` |
| `playwright-report` artifact of each run | Same HTML report, kept 14 days; includes screenshots, videos and traces of failures |
| Run summary | Status and links to the report |
| README badge | Status of the latest run on `main` |

The report is published even when tests fail, so failures can be inspected in the browser.

## Secrets

The workflow reads `ADMIN_USERNAME` and `ADMIN_PASSWORD` from the repository secrets
(Settings → Secrets and variables → Actions). Pull requests from forks don't get secrets, so the
authenticated tests fail there.

## Locally

```bash
cd employee_automation
npm test
npm run report
```

The suite also writes JUnit XML to `test-results/junit-results.xml` for tools that read it.
