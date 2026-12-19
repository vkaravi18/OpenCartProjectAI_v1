import { Page, Locator } from '@playwright/test';

export interface CustomerDetails {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
}

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly hdgRegister: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS and role selectors
        this.txtFirstName = page.locator('#input-firstname');
        this.txtLastName = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.txtTelephone = page.locator('#input-telephone');
        this.txtPassword = page.locator('#input-password');
        this.txtConfirmPassword = page.locator('#input-confirm');
        this.chkPrivacyPolicy = page.locator('input[name="agree"]');
        this.btnContinue = page.locator('input[type="submit"][value="Continue"]');
        this.hdgRegister = page.getByRole('heading', { name: 'Register Account', level: 1 });
    }

    /**
     * Verifies the registration page is displayed
     * @returns Promise<boolean> - true if the registration heading is visible
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            return await this.hdgRegister.isVisible();
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Completes the customer registration form and submits it
     * @param customer - Customer details to register with
     */
    async completeRegistration(customer: CustomerDetails): Promise<void> {
        try {
            await this.txtFirstName.fill(customer.firstName);
            await this.txtLastName.fill(customer.lastName);
            await this.txtEmail.fill(customer.email);
            await this.txtTelephone.fill(customer.telephone);
            await this.txtPassword.fill(customer.password);
            await this.txtConfirmPassword.fill(customer.password);
            await this.chkPrivacyPolicy.check();
            await this.btnContinue.click();
            await this.page.waitForLoadState('domcontentloaded');
        } catch (error) {
            console.log(`Error completing registration: ${error}`);
            throw error;
        }
    }
}
