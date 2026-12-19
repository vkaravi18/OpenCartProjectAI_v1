import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly hdgReturningCustomer: Locator;
    private readonly alertDanger: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS and role selectors
        this.txtEmail = page.locator('#input-email');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('input[type="submit"][value="Login"]');
        this.hdgReturningCustomer = page.getByRole('heading', { name: 'Returning Customer', level: 2 });
        this.alertDanger = page.locator('.alert-danger').first();
    }

    /**
     * Verifies the login page is displayed
     * @returns Promise<boolean> - true if the Returning Customer heading is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            return await this.hdgReturningCustomer.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in with the given customer credentials
     * @param email - Customer e-mail address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        try {
            await this.txtEmail.fill(email);
            await this.txtPassword.fill(password);
            await this.btnLogin.click();
            await this.page.waitForLoadState('domcontentloaded');
        } catch (error) {
            console.log(`Error logging in: ${error}`);
            throw error;
        }
    }

    /**
     * Verifies whether a login warning/error alert is displayed
     * @returns Promise<boolean> - true if the error alert is visible
     */
    async isLoginErrorDisplayed(): Promise<boolean> {
        try {
            return await this.alertDanger.isVisible();
        } catch (error) {
            console.log(`Error checking login error alert: ${error}`);
            return false;
        }
    }

    /**
     * Gets the login warning/error message
     * @returns Promise<string> - Error message text
     */
    async getWarningMessage(): Promise<string> {
        return (await this.alertDanger.innerText()).trim();
    }
}
