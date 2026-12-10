import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly productCards: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchResultText: Locator;

    constructor(page: Page) {
        this.page = page;
        // Each product card is the parent of its level-2 product heading.
        this.productCards = page.getByRole('heading', { level: 2 }).locator('..');
        this.searchInput = page.getByPlaceholder('Tìm kiếm...');
        this.searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
        this.searchResultText = page.getByText(/Kết quả tìm kiếm cho:/);
    }

    productCard(name: string): Locator {
        return this.productCards.filter({ hasText: name });
    }

    async goto(): Promise<void> {
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    }

    async addProductToCart(name: string): Promise<void> {
        await this.productCard(name)
            .getByRole('button', { name: 'Thêm vào giỏ', exact: true })
            .click();
    }

    async openProductDetails(name: string): Promise<void> {
        await this.productCard(name)
            .getByRole('link', { name: 'Xem chi tiết', exact: true })
            .click();
    }

    async search(keyword: string): Promise<void> {
        const response = this.page.waitForResponse(
            (res) => res.url().includes('/api/products?search=') && res.ok(),
        );
        await this.searchInput.fill(keyword);
        await this.searchButton.click();
        await response;
    }

    async openCart(): Promise<void> {
        await this.page.getByRole('link', { name: 'Giỏ hàng' }).click();
    }
}
