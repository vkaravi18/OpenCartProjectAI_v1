/**
 * Test Case: Logout Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Log in using valid customer credentials
 * 3) Verify authentication succeeds
 * 4) Navigate to the logout option and click Logout
 * 5) Verify the logout confirmation page
 * 6) Click Continue and verify the redirect to the homepage
 * 7) Verify authenticated account options are no longer available
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Logout test @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage,
    logoutPage,
}) => {
    test.setTimeout(120000);

    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Log in using valid customer credentials', async () => {
        await homePage.goToLogin();
        await loginPage.login(email, password);
    });

    await test.step('3) Verify authentication succeeds', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('4) Navigate to the logout option and click Logout', async () => {
        await homePage.goToLogout();
    });

    await test.step('5) Verify the logout confirmation page', async () => {
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('6) Click Continue and verify the redirect to the homepage', async () => {
        await logoutPage.clickContinue();
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('7) Verify authenticated account options are no longer available', async () => {
        expect(await homePage.isUserLoggedOut()).toBeTruthy();
    });

    console.log('✅ ✔️ Logout flow completed successfully!');
});
