/*
    Scenario 1: Smoke Test
    1. Login with valid credentials -> Verify that the user is redirected to the home page
    2. 
*/


import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { registerViaAPI } from '../support/auth';
import { applyApiThrottle } from '../support/throttle';

const PASSWORD: string = 'Test1234!';

test.beforeEach(async ({ page }) => {
    const delay = Number(process.env.THROTTLE_MS || 0);
    if (delay > 0) await applyApiThrottle(page, delay)
    else await applyApiThrottle(page, 300);
});

test('Test Scenario 1: Smoke Test', async ({ page, request }) => {
    const email = `scenario-smoke-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.com`;
    const loginPage = new LoginPage(page);
    const home = new HomePage(page);
    let totalProducts = 0;

    await test.step('Create a throwaway user via API', async () => {
        await registerViaAPI(request, { name: 'Scenario Smoke User', email, password: PASSWORD });
    });

    await test.step('Navigate to the login page', async () => {
        await loginPage.goto();
    });

    await test.step('Enter valid credentials and submit the form', async () => {
        await loginPage.login(email, PASSWORD);
    });

    await test.step('Verify that the user is redirected to the home page', async () => {
        await expect(page).toHaveURL('/');
    });

    await test.step('Verify that the page have only 1 h1 element', async () => {
        await expect(home.productCards.first()).toBeVisible();
        await expect.soft(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    });

    await test.step('Verify each product card is displayed with the correct information', async () => {
        // Wait for the product cards to be fetched.
        await expect(home.productCards.first()).toBeVisible();

        const productCount = await home.productCards.count();
        totalProducts = productCount;
        console.log(`Found ${productCount} product cards on the page.`);

        for (let i = 0; i < productCount; i++) {
            const productCard = home.productCards.nth(i);

            // Attribute checks need the <img> element itself: an empty alt
            // removes it from the accessibility tree.
            const image = productCard.locator('img');
            const title = productCard.getByRole('heading', { level: 2 });
            const price = productCard.getByRole('paragraph');

            expect.soft(
                image,
                `Product ${i} card image should be visible`,
            ).toBeVisible();

            expect.soft(
                image,
                `Product ${i} card image should have a valid src attribute`,
            ).toHaveAttribute('src', /.+/);

            expect.soft(
                image,
                `Product ${i} card image should have a valid alt attribute`,
            ).toHaveAttribute('alt', /.+/);

            expect.soft(
                title,
                `Product ${i} card title should not be empty`,
            ).not.toBeEmpty();

            expect.soft(
                price,
                `Product ${i} card price should not be empty`,
            ).not.toBeEmpty();

            expect.soft(
                price,
                `Product ${i} price should have ₫ currency`,
            ).toHaveText(/₫/);
        };
    });

    await test.step('Search products by name', async () => {
        await home.search('iPhone');

        await expect.soft(
            home.productCards.first(),
            'At least one product card should be visible after searching for "iPhone"',
        ).toBeVisible();
        // Wait until the filtered result has replaced the full catalog.
        await expect(
            home.productCards.filter({ hasNotText: 'iPhone' }),
            'Every visible product should match the search keyword',
        ).toHaveCount(0);

        const productCount = await home.productCards.count();
        expect.soft(
            productCount,
            'Expected at least one product to be found after searching for "iPhone"',
        ).toBeGreaterThan(0);

        for (let index = 0; index < productCount; index++) {
            await expect.soft(
                home.productCards.nth(index).getByRole('heading', { level: 2 }),
                `Product ${index + 1} name should match the search keyword`,
            ).toContainText('iPhone', { ignoreCase: true });
        }
    });

    await test.step('Verify that HTML search input is escaped', async () => {
        const htmlKeyword = '<img src=x onerror=alert("XSS")>';

        await home.search(htmlKeyword);

        const resultText = home.searchResultText;

        await expect.soft(
            resultText,
            `Result text should display the escaped HTML keyword: ${htmlKeyword}`,
        ).toHaveText(
            `Kết quả tìm kiếm cho: ${htmlKeyword}`,
        );

        await expect.soft(
            resultText.getByRole('img'),
            `Result text should not contain any img elements`,
        ).toHaveCount(0);

        // <script> has no ARIA role, so a tag locator is required here.
        await expect.soft(
            resultText.locator('script'),
            `Result text should not contain any script elements`,
        ).toHaveCount(0);
        
    });

    await test.step('Clear search results for the next test', async () => {
        await home.search('');
        // Wait until the full catalog replaces the filtered result.
        await expect(home.productCards.nth(totalProducts - 1)).toBeVisible();
    });

    await test.step('Verify that product have a "Xem chi tiết" button', async () => {
        const productCount = await home.productCards.count();
        for (let i = 0; i < productCount; i++) {
            const productCard = home.productCards.nth(i);
            const detailsButton = productCard.getByRole('link', {
                name: 'Xem chi tiết',
                exact: true,
            });
            await expect.soft(
                detailsButton,
                `Product ${i + 1} should have a "Xem chi tiết" button`,
            ).toBeVisible();
        }
    });

    await home.productCards
        .first()
        .getByRole('link', { name: 'Xem chi tiết', exact: true })
        .click();

    await test.step('Verify that the product detail page is displayed', async () => {
        await expect(
            page,
            'Product detail page must be displayed',
        ).toHaveURL(/\/product\/\d+$/);
        await expect(page.getByRole('button', { name: 'Thêm vào giỏ hàng', exact: true })).toBeVisible();
    });
    
    await test.step('Verify that add to cart function is working with correct information', async () => {
        const detail = new ProductDetailPage(page);
        const cart = new CartPage(page);
        const cartButton = page.getByRole('link', { name: 'Giỏ hàng', exact: true });
        const productTitle = await detail.title.textContent();
        const productPrice = await detail.price.textContent();

        await detail.setQuantity(1);
        await detail.addToCart();
        await detail.addToCart();
        await cartButton.click();

        await expect(
            page,
            'Cart page must be displayed',
        ).toHaveURL(/\/cart$/);

        await expect(
            cart.rows,
            'Expected 1 item in the cart'
        ).toHaveCount(1);

        const cartItem = cart.rows.first().getByRole('cell');
        const cartItemTitle = cartItem.nth(0);
        const cartItemPrice = cartItem.nth(1);
        const cartItemQuantity = cartItem.nth(2);
        const cartItemTotal = cartItem.nth(3);

        await expect.soft(
            cartItemTitle,
            'Cart item title should not be empty',
        ).not.toBeEmpty();

        await expect.soft(
            cartItemTitle,
            'Cart item title should match the product title',
        ).toHaveText(productTitle || '');

        await expect.soft(
            cartItemPrice,
            'Cart item price should not be empty',
        ).not.toBeEmpty();

        await expect.soft(
            cartItemPrice,
            'Cart item price should match the product price',
        ).toHaveText(productPrice || '');

        await expect.soft(
            cartItemQuantity,
            'Cart item quantity should be 1',
        ).toHaveText('1');

        await expect.soft(
            cartItemTotal,
            'Cart item total should match the product price',
        ).toHaveText(productPrice || '');
    });

});
