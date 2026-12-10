import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly itemLines: Locator;
    readonly totalInput: Locator;
    readonly summaryTotal: Locator;
    readonly couponInput: Locator;
    readonly applyCouponButton: Locator;
    readonly confirmButton: Locator;
    readonly successHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.itemLines = page.getByRole('listitem');
        // The "Tổng tiền thanh toán" label is not associated with the input,
        // but a number input always exposes the spinbutton role.
        this.totalInput = page.getByRole('spinbutton');
        this.summaryTotal = page.getByText('Tổng thanh toán:', { exact: false }).last();
        this.couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
        this.applyCouponButton = page.getByRole('button', { name: 'Áp dụng' });
        this.confirmButton = page.getByRole('button', { name: 'Xác Nhận Thanh Toán' });
        this.successHeading = page.getByRole('heading', { name: 'Thanh toán thành công!' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/checkout', { waitUntil: 'domcontentloaded' });
    }

    async applyCoupon(code: string): Promise<void> {
        await this.couponInput.fill(code);
        await this.applyCouponButton.click();
    }

    async confirm(): Promise<void> {
        await this.confirmButton.click();
    }
}
