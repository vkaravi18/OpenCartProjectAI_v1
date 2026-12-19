/**
 * Test Case: Valid and Invalid Login Flows
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps (Valid Login):
 * 1) Open the application
 * 2) Navigate to My Account -> Login
 * 3) Verify the login page is displayed
 * 4) Submit valid credentials from configured test data
 * 5) Verify successful authentication and the My Account area
 *
 * Steps (Invalid Login):
 * 1) Open the application
 * 2) Navigate to My Account -> Login
 * 3) Submit invalid credentials
 * 4) Verify authentication fails with the expected warning
 * 5) Verify the customer is not authenticated
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

test.describe('Login flows', () => {

    // OpenCart locks an email after repeated failed logins (oc_customer_login),
    // so reset that transient throttle state to keep failed-login tests deterministic.
    test.beforeEach(async () => {
        await executeQuery('DELETE FROM oc_customer_login');
    });

    test('Valid login test @master @sanity @regression @web', async ({ homePage, loginPage, myAccountPage }) => {
        test.setTimeout(120000);

        const { email, password } = Helper.getLoginDetails();

        await test.step('1) Open the application', async () => {
            expect(await homePage.isHomePageExists()).toBeTruthy();
        });

        await test.step('2) Navigate to My Account -> Login', async () => {
            await homePage.goToLogin();
        });

        await test.step('3) Verify the login page is displayed', async () => {
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('4) Submit valid customer credentials', async () => {
            await loginPage.login(email, password);
        });

        await test.step('5) Verify successful authentication and My Account area', async () => {
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        });

        console.log('✅ ✔️ Valid login flow completed successfully!');
    });

    test('Invalid login test @master @sanity @regression @web', async ({ homePage, loginPage, myAccountPage }) => {
        test.setTimeout(120000);

        const email = RandomDataUtil.getEmail();
        const password = RandomDataUtil.getPassword();

        await test.step('1) Open the application', async () => {
            expect(await homePage.isHomePageExists()).toBeTruthy();
        });

        await test.step('2) Navigate to My Account -> Login', async () => {
            await homePage.goToLogin();
        });

        await test.step('3) Submit invalid customer credentials', async () => {
            await loginPage.login(email, password);
        });

        await test.step('4) Verify authentication fails with the expected warning', async () => {
            expect(await loginPage.isLoginErrorDisplayed()).toBeTruthy();
            expect(await loginPage.getWarningMessage()).toContain('Warning: No match for E-Mail Address and/or Password.');
        });

        await test.step('5) Verify the customer is not authenticated', async () => {
            expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
        });

        console.log('✅ ✔️ Invalid login flow completed successfully!');
    });
});
