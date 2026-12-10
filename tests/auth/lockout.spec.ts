import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { registerViaAPI, uniqueEmail } from '../support/auth';
import { applyThrottleFromEnv } from '../support/throttle';
import { DEFAULT_PASSWORD, DEFAULT_THROTTLE_MS, INVALID_PASSWORD, LOCKOUT } from '../data/test-data';

test.beforeEach(async ({ page }) => {
    await applyThrottleFromEnv(page, DEFAULT_THROTTLE_MS);
});

test('Test 1: Lockout after 3 failed login attempts', async ({ page, request }) => {
    const loginPage = new LoginPage(page);
    const email = uniqueEmail('lockout-attempts');

    await test.step('Create a throwaway user via API', async () => {
        await registerViaAPI(request, { name: 'Lockout Attempts User', email, password: DEFAULT_PASSWORD });
    });

    await test.step('Open the login page', async () => {
        await loginPage.goto();
    });

    for (let i = 1; i <= LOCKOUT.attempts; i++) {
        await test.step(`Attempt ${i}: Enter invalid credentials and submit the form`, async () => {
            await loginPage.login(email, INVALID_PASSWORD);
        });
    }

    await test.step('Login with valid credentials after lockout', async () => {
        await loginPage.login(email, DEFAULT_PASSWORD);
    });

    await test.step('Verify that login fails with a lockout error message', async () => {
        await expect(loginPage.errorMessage).toBeVisible();
    });
});

test('Test 2: FIND-A2 Lockout duration and reset', async ({ page, request }) => {
    test.setTimeout(LOCKOUT.testTimeoutMs);

    const loginPage = new LoginPage(page);
    const email = uniqueEmail('lockout-duration');

    await test.step('Create a throwaway user via API', async () => {
        await registerViaAPI(request, { name: 'Lockout Duration User', email, password: DEFAULT_PASSWORD });
    });

    await test.step('Open the login page', async () => {
        await loginPage.goto();
    });

    for (let i = 1; i <= LOCKOUT.attempts; i++) {
        await test.step(`Attempt ${i}: Enter invalid credentials and submit the form`, async () => {
            await loginPage.login(email, INVALID_PASSWORD);
        });
    }

    await test.step('Wait for lockout duration to expire', async () => {
        await page.waitForTimeout(LOCKOUT.waitMs);
    });

    await test.step('Login with valid credentials after lockout duration', async () => {
        await loginPage.login(email, DEFAULT_PASSWORD);
    });

    await test.step('Verify that login succeeds after lockout duration', async () => {
        await expect(loginPage.errorMessage).not.toBeVisible();
        await expect(page).toHaveURL('/');
    });
});

test('Test 3: FIND-A3 Login succeeds with in 3 retries', async ({ page, request }) => {
    const loginPage = new LoginPage(page);
    const email = uniqueEmail('lockout-retries');

    await test.step('Create a throwaway user via API', async () => {
        await registerViaAPI(request, { name: 'Lockout Retries User', email, password: DEFAULT_PASSWORD });
    });

    await test.step('Open the login page', async () => {
        await loginPage.goto();
    });

    for (let i = 1; i < LOCKOUT.attempts; i++) {
        await test.step(`Attempt ${i}: Enter invalid credentials and submit the form`, async () => {
            await loginPage.login(email, INVALID_PASSWORD);
        });
    }

    await test.step('Attempt 3: Enter valid credentials and submit the form', async () => {
        await loginPage.login(email, DEFAULT_PASSWORD);
    });

    await test.step('Verify that login succeeds with valid credentials', async () => {
        await expect(loginPage.errorMessage).not.toBeVisible();
        await expect(page).toHaveURL('/');
    });
});
