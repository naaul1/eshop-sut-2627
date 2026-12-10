import { Page, Locator } from '@playwright/test';

export class LoginPage {

    page: Page;
    emailInput: Locator
    passwordInput: Locator
    submitButton: Locator
    errorMessage: Locator

    constructor(page: Page) {
        this.page = page;

        // The SUT renders <label> next to <input> without htmlFor/id, so the
        // labels are not part of the accessible name yet. Roles keep the
        // locators resilient until that accessibility bug is fixed.
        this.emailInput = page.getByRole('textbox').nth(0);
        // Password inputs have no implicit "textbox" role, so fall back to the
        // semantic type selector once the SUT masks the field (FIND-A1).
        this.passwordInput = page
            .locator('input[type="password"]')
            .or(page.getByRole('textbox').nth(1));
        this.submitButton = page.getByRole('button', { name: 'Sign In' });
        this.errorMessage = page.getByText(/Đăng nhập thất bại./);
    }
    
    async goto() { await this.page.goto('/login', { waitUntil: 'domcontentloaded' }); }
    
    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}
