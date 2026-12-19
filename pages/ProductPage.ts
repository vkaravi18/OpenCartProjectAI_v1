import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly hdgProductName: Locator;
    private readonly lblProductPrice: Locator;
    private readonly txtQuantity: Locator;
    private readonly btnAddToCart: Locator;
    private readonly alertSuccess: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.hdgProductName = page.locator('#content h1').first();
        this.lblProductPrice = page.locator('#content .list-unstyled h2').first();
        this.txtQuantity = page.locator('#input-quantity');
        this.btnAddToCart = page.locator('#button-cart');
        this.alertSuccess = page.locator('.alert-success').first();
    }

    /**
     * Verifies the product details page is displayed
     * @returns Promise<boolean> - true if the product name heading is visible
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            return await this.hdgProductName.isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the displayed product name
     * @returns Promise<string> - Product name text
     */
    async getProductName(): Promise<string> {
        return (await this.hdgProductName.innerText()).trim();
    }

    /**
     * Gets the displayed product unit price
     * @returns Promise<string> - Product price text
     */
    async getProductPrice(): Promise<string> {
        return (await this.lblProductPrice.innerText()).trim();
    }

    /**
     * Sets the quantity of the product
     * @param quantity - Quantity to select
     */
    async setQuantity(quantity: number): Promise<void> {
        await this.txtQuantity.fill(String(quantity));
    }

    /**
     * Adds the product to the shopping cart
     * @returns Promise<void>
     */
    async clickAddToCart(): Promise<void> {
        await this.btnAddToCart.click();
        await this.alertSuccess.waitFor({ state: 'visible' });
    }

    /**
     * Gets the add-to-cart confirmation message
     * @returns Promise<string> - Confirmation message text
     */
    async getSuccessMessage(): Promise<string> {
        return (await this.alertSuccess.innerText()).trim();
    }
}
