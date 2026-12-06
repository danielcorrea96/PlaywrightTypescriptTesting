# Contributing

## Before you start

1. Follow [SETUP.md](SETUP.md) to install and configure the project.
2. Read the scenarios in [docs/TEST-PLAN.md](docs/TEST-PLAN.md).

## Conventions

- **Page Object Model.** Tests talk to page objects in `tests/pages/`; selectors live only there.
- **Authenticated tests** use the `loggedInPage` fixture from `tests/fixtures/authFixture.ts`.
- **Relative URLs.** Navigate with paths such as `/Employee`; the base URL comes from `BASE_URL`.
- **No credentials in code.** Read them from `env` in `config/env.ts`.
- **Locators.** Prefer `getByRole`, `getByLabel` and `getByText` over CSS; avoid positional selectors.
- **Web-first assertions.** Use `await expect(locator).toBeVisible()` and similar; never `waitForTimeout`.
- **Independent tests.** Each test creates the data it needs with unique values (for example `Date.now()`), so tests can run in any order.
- **Names** describe behaviour: `failed login with incorrect password`, not `login test 2`.

Example:

```typescript
import { test, expect } from '../fixtures/authFixture';
import { EmployeePage } from '../pages/EmployeePage';

test('create a new employee successfully', async ({ loggedInPage: page }) => {
  const employee = { name: `AutoUser ${Date.now()}`, /* ... */ };
  const employees = new EmployeePage(page);

  await employees.create(employee);
  await employees.searchByEmail(employee.email);

  await expect(employees.rowByEmail(employee.email)).toContainText(employee.name);
});
```

## Before opening a pull request

```bash
npm run typecheck
npm test
```

- [ ] Type check and tests pass locally.
- [ ] New scenarios are added to `docs/TEST-PLAN.md`.
- [ ] No credentials, `.env` files or reports are committed.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `test(auth): add password reset tests`,
`fix(employee): update create button locator`, `docs: update setup guide`, `ci: ...`, `chore: ...`.
