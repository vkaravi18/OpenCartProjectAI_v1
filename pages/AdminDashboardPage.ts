import { Page, Locator } from '@playwright/test';

export class AdminDashboardPage {
    private readonly page: Page;

    // Locators
    private readonly hdgDashboard: Locator;
    private readonly lnkCustomers: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.hdgDashboard = page.getByRole('heading', { name: 'Dashboard', level: 1 });
        this.lnkCustomers = page.locator('a[href*="route=customer/customer&"]').first();
    }

    /**
     * Verifies the admin dashboard is displayed
     * @returns Promise<boolean> - true if the dashboard heading is visible
     */
    async isAdminDashboardExists(): Promise<boolean> {
        try {
            return await this.hdgDashboard.isVisible();
        } catch (error) {
            console.log(`Error checking admin dashboard: ${error}`);
            return false;
        }
    }

    /**
     * Navigates to the Customers list page in the admin portal
     */
    async goToCustomers(): Promise<void> {
        const href = await this.lnkCustomers.getAttribute('href');
        if (!href) {
            throw new Error('Admin Customers menu link was not found');
        }
        await this.page.goto(href);
        await this.page.waitForLoadState('domcontentloaded');
    }
}
