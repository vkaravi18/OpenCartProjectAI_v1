import { Page, Locator } from '@playwright/test';

export class AdminLoginPage {
    private readonly page: Page;
    private readonly adminUrl: string;

    // Locators
    private readonly txtUsername: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly hdgLogin: Locator;

    constructor(page: Page) {
        this.page = page;

        // Build the admin URL from the configured web application URL
        const baseUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/';
        this.adminUrl = `${baseUrl.replace(/\/?$/, '/')}admin/index.php`;

        // Initialize locators with CSS and role selectors
        this.txtUsername = page.locator('#input-username');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('button[type="submit"]').first();
        this.hdgLogin = page.getByRole('heading', { name: /Please enter your login details/i, level: 1 });
    }

    /**
     * Opens the OpenCart admin portal login page
     */
    async open(): Promise<void> {
        await this.page.goto(this.adminUrl);
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Verifies the admin login page is displayed
     * @returns Promise<boolean> - true if the login heading is visible
     */
    async isAdminLoginPageExists(): Promise<boolean> {
        try {
            return await this.hdgLogin.isVisible();
        } catch (error) {
            console.log(`Error checking admin login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in to the admin portal with the given credentials
     * @param username - Administrator username
     * @param password - Administrator password
     */
    async login(username: string, password: string): Promise<void> {
        try {
            await this.txtUsername.fill(username);
            await this.txtPassword.fill(password);
            await this.btnLogin.click();
            await this.page.waitForLoadState('domcontentloaded');
        } catch (error) {
            console.log(`Error logging in to admin portal: ${error}`);
            throw error;
        }
    }
}
