import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly hdgSearchResults: Locator;
    private readonly productNames: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.hdgSearchResults = page.getByRole('heading', { name: /^Search - / }).first();
        this.productNames = page.locator('#content h4');
    }

    /**
     * Verifies the search results page is displayed
     * @returns Promise<boolean> - true if the search results heading is visible
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            return await this.hdgSearchResults.isVisible();
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product names displayed in the search results
     * @returns Promise<string[]> - Array of product names
     */
    async getProductNames(): Promise<string[]> {
        const names = await this.productNames.allInnerTexts();
        return names.map((name) => name.trim());
    }

    /**
     * Verifies a product is listed in the search results
     * @param productName - Name of the product to look for
     * @returns Promise<boolean> - true if the product is listed
     */
    async isProductListed(productName: string): Promise<boolean> {
        const names = await this.getProductNames();
        return names.includes(productName);
    }

    /**
     * Opens the product details page for the given product
     * @param productName - Name of the product to open
     */
    async clickProduct(productName: string): Promise<void> {
        await this.page.getByRole('link', { name: productName, exact: true }).first().click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
