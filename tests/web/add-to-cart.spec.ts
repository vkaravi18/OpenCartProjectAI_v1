/**
 * Test Case: Add Product to Cart
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Search for a known product
 * 3) Open the product details page and verify the details
 * 4) Set the quantity and add the product to the cart
 * 5) Verify the product-added confirmation message
 * 6) Open the shopping cart and verify the product and quantity
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Add product to cart test @master @sanity @regression @web', async ({
    homePage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    test.setTimeout(120000);

    const { productName } = Helper.getProductDetails();
    const quantity = 2;

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Search for a known product', async () => {
        await homePage.searchForProduct(productName);
    });

    await test.step('3) Open the product details page and verify the details', async () => {
        await searchResultsPage.clickProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toContain(productName);
    });

    await test.step('4) Set the quantity and add the product to the cart', async () => {
        await productPage.setQuantity(quantity);
        await productPage.clickAddToCart();
    });

    await test.step('5) Verify the product-added confirmation message', async () => {
        expect(await productPage.getSuccessMessage()).toContain(`You have added ${productName}`);
    });

    await test.step('6) Open the shopping cart and verify the product and quantity', async () => {
        await homePage.openShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.getProductName()).toContain(productName);
        expect(await cartPage.getQuantity()).toBe(String(quantity));
    });

    console.log('✅ ✔️ Add product to cart flow completed successfully!');
});
