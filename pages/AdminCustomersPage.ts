import { Page, Locator } from '@playwright/test';

export class AdminCustomersPage {
    private readonly page: Page;

    // Locators
    private readonly txtFilterEmail: Locator;
    private readonly btnFilter: Locator;
    private readonly customerRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtFilterEmail = page.locator('#input-email');
        this.btnFilter = page.locator('#button-filter');
        this.customerRows = page.locator('#form-customer tbody tr');
    }

    /**
     * Verifies the Customers list page is displayed
     * @returns Promise<boolean> - true if the filter button is visible
     */
    async isCustomersPageExists(): Promise<boolean> {
        try {
            return await this.btnFilter.isVisible();
        } catch (error) {
            console.log(`Error checking customers page: ${error}`);
            return false;
        }
    }

    /**
     * Filters the customer list by email address
     * @param email - Customer email address to search for
     */
    async searchCustomerByEmail(email: string): Promise<void> {
        await this.txtFilterEmail.fill(email);
        await this.btnFilter.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Verifies a customer with the given email is listed
     * @param email - Customer email address
     * @returns Promise<boolean> - true if exactly one matching customer row is present
     */
    async isCustomerListed(email: string): Promise<boolean> {
        const matchingRows = this.customerRows.filter({ hasText: email });
        return (await matchingRows.count()) === 1;
    }

    /**
     * Opens the customer record matching the given email address
     * @param email - Customer email address
     */
    async openCustomerByEmail(email: string): Promise<void> {
        const row = this.customerRows.filter({ hasText: email }).first();
        await row.locator('a[href*="route=customer/customer/edit"]').click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
