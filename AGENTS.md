# AGENTS.md

## Playwright E2E

- Config: `playwright.config.ts`. Only `tests/**/*.spec.ts` is collected. `test/` and root `test.e2e.ts` belong to WebdriverIO (unrelated, ignored by Playwright).
- Page objects: `tests/pages/`; test data: `tests/data/`; API/auth, throttle and reporter helpers: `tests/support/`.
- Run all: `npm test`. Headed: `npm run test:headed`. Flake measurement: `npm run test:flaky -- tests/auth/login.spec.ts -g "Test 1"`. HTML report: `npm run report`.
- One file: `npx playwright test tests/auth/login.spec.ts`. One test: add `-g "Test 4"`.
- First run after clone: `npx playwright install chromium`.
- `webServer` auto-starts backend :3000, web :5173, admin :5174 and reuses already-running servers locally. `baseURL` is web :5173 only; admin specs must use absolute `http://localhost:5174`.
- Only the Chromium project exists. Keep `locale: vi-VN` / `timezoneId`: price assertions depend on `30.000.000 ₫` formatting.

## SUT and test policy

- The SUT is intentionally buggy. Tests named `FIND-*` assert `README.md` requirements and are expected to fail. Do not weaken assertions, add `test.fail()`, or skip them. Expected outcomes are tabulated in `docs/report.md`.
- Every test must create a throwaway user via `tests/support/auth.ts` (`registerViaAPI` + random email). Never use the shared `test@eshop.com` account: login tests can lock it for ~180 s and break later runs.
- Admin account is `admin@eshop.com` / `Admin123!`. The `admin123` password in `setup_guide.md` is stale.
- Cart lives in React memory. Build it with UI clicks and navigate with in-app links; `page.goto()`/`reload()` empties it.
- Before clicking "Tiến hành thanh toán", wait for the `Chào` user link (the `/api/users/me` call). Clicking earlier redirects to `/login`.
- Admin tests need a separate `browser.newContext()` opened at :5174. A user JWT seeded into :5173 localStorage does not authenticate the admin app.
- Restarting the backend wipes the SQLite DB: `backend/database.js` drops and reseeds every table on startup. Do not restart :3000 mid-run.

## Selector and timing gotchas

- Prefer existing POMs. They encode SUT accessibility bugs: login inputs are unlabeled (`getByRole('textbox')`, `input[type="password"]`), quantity/total are `getByRole('spinbutton')`, and a product card is the parent of its `h2` (`heading.locator('..')`).
- Image `alt` checks need `locator('img')`; an empty alt removes the image from the accessibility tree, so role locators cannot see it.
- Search through `HomePage.search()`: it waits for the `/api/products?search=` response. Filling and clicking manually races the product list.
- `THROTTLE_MS` adds an artificial delay to every `/api/**` request. `login`, `lockout` and `sc01` apply 300 ms even when it is unset, so they run slower by design.
- Terminal output is the custom `tests/support/file-summary-reporter.ts`: only per-file totals. Per-expect details are in `playwright-report/index.html`.
- Global limits: 60 s per test, 3 s per assertion, `workers: 1`, `retries: 0` by default. `PLAYWRIGHT_RETRIES` and `PLAYWRIGHT_WORKERS` override them for flake measurement. Long specs raise their own timeout (`test.setTimeout`). Failures leave trace/screenshot/video in `test-results/`.
