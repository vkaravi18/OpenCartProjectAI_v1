import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly hdgMyAccount: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role selectors
        this.hdgMyAccount = page.getByRole('heading', { name: 'My Account', level: 2 }).first();
    }

    /**
     * Verifies the authenticated My Account page is displayed
     * @returns Promise<boolean> - true if the My Account heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            return await this.hdgMyAccount.isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }
}
