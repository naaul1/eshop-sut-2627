import { Page, Locator } from '@playwright/test';

export class ProductDetailPage {
    readonly page: Page;
    readonly title: Locator;
    readonly price: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.getByRole('heading', { level: 1 });
        this.price = page.getByRole('paragraph').filter({ hasText: '₫' }).first();
        // The "Số lượng" label is not associated with the input in the SUT.
        this.quantityInput = page.getByRole('spinbutton');
        this.addToCartButton = page.getByRole('button', { name: /Thêm vào giỏ hàng|Đã thêm/ });
    }

    async goto(productId: number): Promise<void> {
        await this.page.goto(`/product/${productId}`, { waitUntil: 'domcontentloaded' });
    }

    async setQuantity(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
    }

    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }
}
