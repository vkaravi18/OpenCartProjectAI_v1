import { Page, Locator } from '@playwright/test';

export class AdminCustomerEditPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly drpStatus: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtFirstName = page.locator('#input-firstname');
        this.txtLastName = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.drpStatus = page.locator('select[name="status"]');
    }

    /**
     * Verifies the customer edit form is displayed
     * @returns Promise<boolean> - true if the first name field is visible
     */
    async isCustomerFormExists(): Promise<boolean> {
        try {
            return await this.txtFirstName.isVisible();
        } catch (error) {
            console.log(`Error checking customer form: ${error}`);
            return false;
        }
    }

    /**
     * Gets the customer first name from the edit form
     * @returns Promise<string> - First name value
     */
    async getFirstName(): Promise<string> {
        return (await this.txtFirstName.inputValue()).trim();
    }

    /**
     * Gets the customer last name from the edit form
     * @returns Promise<string> - Last name value
     */
    async getLastName(): Promise<string> {
        return (await this.txtLastName.inputValue()).trim();
    }

    /**
     * Gets the customer email from the edit form
     * @returns Promise<string> - Email value
     */
    async getEmail(): Promise<string> {
        return (await this.txtEmail.inputValue()).trim();
    }

    /**
     * Gets the selected customer status text from the edit form
     * @returns Promise<string> - Selected status label (e.g. Enabled / Disabled)
     */
    async getStatus(): Promise<string> {
        return (await this.drpStatus.evaluate((select: HTMLSelectElement) => select.options[select.selectedIndex].text)).trim();
    }
}
