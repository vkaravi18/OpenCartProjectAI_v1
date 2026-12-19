/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @regression @end-to-end
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer using dynamically generated unique data
 * 3) Verify successful registration
 * 4) Log out
 * 5) Log in again using the newly created credentials
 * 6) Verify successful authentication
 * 7) Search for a known product
 * 8) Open the product details page
 * 9) Add the product to the cart
 * 10) Open the shopping cart
 * 11) Verify the correct product
 * 12) Verify the quantity
 * 13) Verify the product price
 * 14) Verify the applicable cart total
 * 15) Verify that the complete journey finishes without errors
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-End Shopping Flow test @master @regression @end-to-end', async ({
    homePage,
    registerPage,
    accountSuccessPage,
    logoutPage,
    loginPage,
    myAccountPage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    test.setTimeout(180000);

    const { productName } = Helper.getProductDetails();
    const quantity = 2;
    const password = 'Test@1234';
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `${RandomDataUtil.getUsername()}${Date.now()}@example.com`,
        telephone: RandomDataUtil.getPhoneNumber(),
        password,
    };
    let productPrice = '';
    let unitPrice = 0;

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Register a new customer using dynamically generated unique data', async () => {
        await homePage.goToRegister();
        await registerPage.completeRegistration(customer);
    });

    await test.step('3) Verify successful registration', async () => {
        expect(await accountSuccessPage.isAccountSuccessExists()).toBeTruthy();
    });

    await test.step('4) Log out', async () => {
        await homePage.goToLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step('5) Log in again using the newly created credentials', async () => {
        await homePage.goToLogin();
        await loginPage.login(customer.email, customer.password);
    });

    await test.step('6) Verify successful authentication', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('7) Search for a known product', async () => {
        await homePage.searchForProduct(productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    });

    await test.step('8) Open the product details page', async () => {
        await searchResultsPage.clickProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toContain(productName);
        productPrice = await productPage.getProductPrice();
    });

    await test.step('9) Add the product to the cart', async () => {
        await productPage.setQuantity(quantity);
        await productPage.clickAddToCart();
        expect(await productPage.getSuccessMessage()).toContain(`You have added ${productName}`);
    });

    await test.step('10) Open the shopping cart', async () => {
        await homePage.openShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
    });

    await test.step('11) Verify the correct product', async () => {
        expect(await cartPage.getProductName()).toContain(productName);
    });

    await test.step('12) Verify the quantity', async () => {
        expect(await cartPage.getQuantity()).toBe(String(quantity));
    });

    await test.step('13) Verify the product price', async () => {
        unitPrice = Helper.convertPriceToNumber(await cartPage.getUnitPrice());
        expect(unitPrice).toBe(Helper.convertPriceToNumber(productPrice));
    });

    await test.step('14) Verify the applicable cart total', async () => {
        const cartTotal = Helper.convertPriceToNumber(await cartPage.getCartTotal());
        expect(cartTotal).toBeCloseTo(unitPrice * quantity, 2);
    });

    await test.step('15) Verify that the complete journey finishes without errors', async () => {
        expect(await cartPage.hasErrorAlert()).toBeFalsy();
    });

    console.log('✅ ✔️ End-to-End shopping flow completed successfully!');
});
