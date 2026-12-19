/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Enter a known product name in the search field and submit
 * 3) Verify the search results page is displayed
 * 4) Verify the expected product appears in the results
 * 5) Verify the displayed product name matches the search criteria
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product search test @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
    test.setTimeout(120000);

    const { productName } = Helper.getProductDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Search for a known product', async () => {
        await homePage.searchForProduct(productName);
    });

    await test.step('3) Verify the search results page is displayed', async () => {
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    });

    await test.step('4) Verify the expected product appears in the results', async () => {
        expect(await searchResultsPage.isProductListed(productName)).toBeTruthy();
    });

    await test.step('5) Verify the displayed product name matches the search criteria', async () => {
        const productNames = await searchResultsPage.getProductNames();
        expect(productNames).toContain(productName);
    });

    console.log('✅ ✔️ Product search flow completed successfully!');
});
