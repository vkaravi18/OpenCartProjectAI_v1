import { Page, Locator } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly hdgLogout: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role selectors
        this.hdgLogout = page.getByRole('heading', { name: 'Account Logout', level: 1 });
        this.btnContinue = page.getByRole('link', { name: 'Continue' }).first();
    }

    /**
     * Verifies the logout confirmation page is displayed
     * @returns Promise<boolean> - true if the logout heading is visible
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            return await this.hdgLogout.isVisible();
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Clicks Continue on the logout confirmation page
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
