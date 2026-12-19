/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Register
 * 3) Verify the registration page is displayed
 * 4) Generate unique customer data and submit the form
 * 5) Verify successful registration and confirmation
 * 6) Verify the new account is available through account navigation
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({
    homePage,
    registerPage,
    accountSuccessPage,
    myAccountPage,
}) => {
    test.setTimeout(120000);

    const password = 'Test@1234';
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `${RandomDataUtil.getUsername()}${Date.now()}@example.com`,
        telephone: RandomDataUtil.getPhoneNumber(),
        password,
    };

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Register', async () => {
        await homePage.goToRegister();
    });

    await test.step('3) Verify the registration page is displayed', async () => {
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    });

    await test.step('4) Fill and submit the registration form with unique data', async () => {
        await registerPage.completeRegistration(customer);
    });

    await test.step('5) Verify successful registration', async () => {
        expect(await accountSuccessPage.isAccountSuccessExists()).toBeTruthy();
    });

    await test.step('6) Verify the new account is available through account navigation', async () => {
        await accountSuccessPage.clickContinue();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ ✔️ User registration flow completed successfully!');
});
