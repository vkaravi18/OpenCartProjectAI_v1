import { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly hdgShoppingCart: Locator;
    private readonly lnkProductName: Locator;
    private readonly txtQuantity: Locator;
    private readonly lblUnitPrice: Locator;
    private readonly lblLineTotal: Locator;
    private readonly lblCartTotal: Locator;
    private readonly alertDanger: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.hdgShoppingCart = page.locator('#content h1').filter({ hasText: 'Shopping Cart' });
        this.lnkProductName = page.locator('#content table.table-bordered tbody tr td.text-left a').first();
        this.txtQuantity = page.locator('#content table.table-bordered tbody tr input[name^="quantity"]').first();
        this.lblUnitPrice = page.locator('#content table.table-bordered tbody tr td.text-right').first();
        this.lblLineTotal = page.locator('#content table.table-bordered tbody tr td.text-right').nth(1);
        const totalRow = page.locator('#content tbody tr').filter({ has: page.locator('td strong', { hasText: /^Total:/ }) }).first();
        this.lblCartTotal = totalRow.locator('td').last();
        this.alertDanger = page.locator('.alert-danger');
    }

    /**
     * Verifies the shopping cart page is displayed
     * @returns Promise<boolean> - true if the Shopping Cart heading is visible
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.hdgShoppingCart.isVisible();
        } catch (error) {
            console.log(`Error checking shopping cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name displayed in the cart
     * @returns Promise<string> - Product name text
     */
    async getProductName(): Promise<string> {
        return (await this.lnkProductName.innerText()).trim();
    }

    /**
     * Gets the quantity displayed in the cart
     * @returns Promise<string> - Quantity value
     */
    async getQuantity(): Promise<string> {
        return (await this.txtQuantity.inputValue()).trim();
    }

    /**
     * Gets the unit price displayed in the cart
     * @returns Promise<string> - Unit price text
     */
    async getUnitPrice(): Promise<string> {
        return (await this.lblUnitPrice.innerText()).trim();
    }

    /**
     * Gets the line total displayed in the cart
     * @returns Promise<string> - Line total text
     */
    async getLineTotal(): Promise<string> {
        return (await this.lblLineTotal.innerText()).trim();
    }

    /**
     * Gets the applicable cart total
     * @returns Promise<string> - Cart total text
     */
    async getCartTotal(): Promise<string> {
        return (await this.lblCartTotal.innerText()).trim();
    }

    /**
     * Verifies whether any error alert is displayed in the cart
     * @returns Promise<boolean> - true if an error alert is visible
     */
    async hasErrorAlert(): Promise<boolean> {
        try {
            return (await this.alertDanger.count()) > 0;
        } catch (error) {
            console.log(`Error checking cart alerts: ${error}`);
            return false;
        }
    }
}
