import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly lnkLogout: Locator;
    private readonly lnkShoppingCart: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;
    private readonly hdgFeatured: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.lnkMyAccount = page.getByRole('link', { name: 'My Account' }).first();
        this.lnkRegister = page.getByRole('link', { name: 'Register' }).first();
        this.lnkLogin = page.getByRole('link', { name: 'Login' }).first();
        this.lnkLogout = page.getByRole('link', { name: 'Logout' }).first();
        this.lnkShoppingCart = page.getByRole('link', { name: 'Shopping Cart' }).first();
        this.txtSearch = page.locator('#search input[name="search"]').first();
        this.btnSearch = page.locator('#search button').first();
        this.hdgFeatured = page.locator('#content h3').filter({ hasText: 'Featured' }).first();
    }

    /**
     * Verifies the store home page is displayed
     * @returns Promise<boolean> - true if the home page is displayed
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return await this.hdgFeatured.isVisible();
        } catch (error) {
            console.log(`Error checking home page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the My Account dropdown in the header
     */
    async openMyAccountMenu(): Promise<void> {
        await this.lnkMyAccount.click();
    }

    /**
     * Navigates to the customer registration page
     */
    async goToRegister(): Promise<void> {
        await this.openMyAccountMenu();
        await this.lnkRegister.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Navigates to the customer login page
     */
    async goToLogin(): Promise<void> {
        await this.openMyAccountMenu();
        await this.lnkLogin.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Logs out the currently authenticated customer
     */
    async goToLogout(): Promise<void> {
        await this.openMyAccountMenu();
        await this.lnkLogout.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Searches for a product using the header search box
     * @param productName - Name of the product to search for
     */
    async searchForProduct(productName: string): Promise<void> {
        await this.txtSearch.fill(productName);
        await this.btnSearch.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Opens the shopping cart from the header
     */
    async openShoppingCart(): Promise<void> {
        await this.lnkShoppingCart.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Verifies the customer is logged out by checking the account menu
     * @returns Promise<boolean> - true if Login is available and Logout is not
     */
    async isUserLoggedOut(): Promise<boolean> {
        try {
            await this.openMyAccountMenu();
            const loginVisible = await this.lnkLogin.isVisible();
            const logoutCount = await this.page.getByRole('link', { name: 'Logout' }).count();
            return loginVisible && logoutCount === 0;
        } catch (error) {
            console.log(`Error checking logged out state: ${error}`);
            return false;
        }
    }
}
