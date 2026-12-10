import { test, expect, APIRequestContext, Page } from '@playwright/test';
import { loginViaAPI, registerViaAPI, seedAuthToken, uniqueEmail } from '../support/auth';
import { applyThrottleFromEnv } from '../support/throttle';
import { HomePage } from '../pages/HomePage';
import {
  AIRPODS,
  BIGBUY,
  BIGBUY_BELOW_MIN_TOTAL,
  COUPON_CASES,
  DEFAULT_PASSWORD,
  IPHONE,
  SAVE10,
  TEXT,
} from '../data/test-data';

const PRODUCTS = [IPHONE.name, AIRPODS.name];

test.beforeEach(async ({ page }) => {
  await applyThrottleFromEnv(page);
});

async function createUser(request: APIRequestContext): Promise<string> {
  const email = uniqueEmail('scenario3');
  await registerViaAPI(request, {
    name: 'Scenario 3 User',
    email,
    password: DEFAULT_PASSWORD,
  });
  const { token } = await loginViaAPI(request, { email, password: DEFAULT_PASSWORD });
  return token;
}

async function openCheckout(page: Page, request: APIRequestContext): Promise<void> {
  const token = await createUser(request);
  await seedAuthToken(page, token);

  const home = new HomePage(page);
  await home.goto();
  await expect(page.getByRole('link', { name: /Chào/ })).toBeVisible();
  for (const product of PRODUCTS) {
    await home.addProductToCart(product);
  }
  await home.openCart();
  await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
  await expect(page).toHaveURL(/\/checkout$/);
}

async function applyCoupon(page: Page, code: string): Promise<void> {
  await page.getByPlaceholder('Nhập mã giảm giá...').fill(code);
  await page.getByRole('button', { name: 'Áp dụng' }).click();
}

for (const couponCase of COUPON_CASES) {
  test(`Scenario 3: ${couponCase.name}`, async ({ page, request }) => {
    await openCheckout(page, request);
    await applyCoupon(page, couponCase.code);

    if ('expectedTotal' in couponCase) {
      await expect(page.getByText(couponCase.expectedMessage)).toBeVisible();
      const totalText = await page
        .getByRole('paragraph')
        .filter({ hasText: 'Thành tiền:' })
        .innerText();
      expect.soft(
        Number(totalText.replace(/[^\d]/g, '')),
        couponCase.name,
      ).toBe(couponCase.expectedTotal);
      return;
    }

    await expect(
      page.getByRole('paragraph').filter({ hasText: couponCase.expectedMessage }),
    ).toBeVisible();
  });
}

test('Scenario 3: BIGBUY is rejected below its minimum order amount', async ({ page, request }) => {
  await openCheckout(page, request);
  await page.getByRole('spinbutton').fill(String(BIGBUY_BELOW_MIN_TOTAL));
  await applyCoupon(page, BIGBUY.code);

  await expect(
    page.getByRole('paragraph').filter({ hasText: TEXT.couponBelowMin }),
  ).toBeVisible();
});

test('Scenario 3: SAVE10 cannot be reused after checkout by the same user', async ({ page, request }) => {
  await openCheckout(page, request);
  await applyCoupon(page, SAVE10.code);
  await expect(page.getByText(/Áp dụng thành công/)).toBeVisible();
  await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
  await expect(page.getByRole('heading', { name: 'Thanh toán thành công!' })).toBeVisible();

  await page.getByRole('button', { name: 'Quay lại trang chủ' }).click();
  const home = new HomePage(page);
  for (const product of PRODUCTS) {
    await home.addProductToCart(product);
  }
  await home.openCart();
  await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
  await expect(page).toHaveURL(/\/checkout$/);

  await applyCoupon(page, SAVE10.code);
  await expect(
    page.getByRole('paragraph').filter({ hasText: TEXT.couponAlreadyUsed }),
  ).toBeVisible();
});

test('Scenario 3: unauthenticated visitors are redirected from checkout to login', async ({ page }) => {
  await page.goto('/checkout', { waitUntil: 'domcontentloaded' });
  await expect.soft(page).toHaveURL(/\/login$/);
});
