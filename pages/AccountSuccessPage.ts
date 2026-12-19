import { Page, Locator } from '@playwright/test';

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly hdgAccountCreated: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.hdgAccountCreated = page.getByRole('heading', { name: 'Your Account Has Been Created!', level: 1 });
        this.btnContinue = page.locator('#content a').filter({ hasText: 'Continue' }).first();
    }

    /**
     * Verifies the account-created confirmation page is displayed
     * @returns Promise<boolean> - true if the confirmation heading is visible
     */
    async isAccountSuccessExists(): Promise<boolean> {
        try {
            return await this.hdgAccountCreated.isVisible();
        } catch (error) {
            console.log(`Error checking account success page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks Continue on the account-created confirmation page
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
