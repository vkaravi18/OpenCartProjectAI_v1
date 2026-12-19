/**
 * Test Case: Login Flow (Data Driven using External File)
 *
 * Tags: @master @datadriven @regression @web
 *
 * Steps:
 * For each data row loaded from testdata/opencart_logindata.json:
 * 1) Open the application and navigate to the login page
 * 2) Submit the row's credentials (blank values are left empty)
 * 3) Validate the outcome against the row's expected value
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { executeQuery } from '../../utils/dbClient';

type LoginRow = {
    testName: string;
    email: string;
    password: string;
    expected: string;
};

const loginData = DataProvider.readJson('./testdata/opencart_logindata.json') as LoginRow[];

test.describe('Data-driven login', () => {

    // OpenCart locks an email after repeated failed logins (oc_customer_login),
    // so reset that transient throttle state before each row for deterministic results.
    test.beforeEach(async () => {
        await executeQuery('DELETE FROM oc_customer_login');
    });

    loginData.forEach((row, index) => {
        test(`Data-driven login #${index + 1} - ${row.testName} @master @datadriven @regression @web`, async ({
            homePage,
            loginPage,
            myAccountPage,
        }) => {
            test.setTimeout(120000);

            const email = (row.email ?? '').trim();
            const password = (row.password ?? '').trim();

            await test.step('1) Open the application and navigate to the login page', async () => {
                expect(await homePage.isHomePageExists()).toBeTruthy();
                await homePage.goToLogin();
            });

            await test.step('2) Submit the row credentials', async () => {
                await loginPage.login(email, password);
            });

            if (row.expected === 'success') {
                await test.step('3) Verify successful login and My Account page', async () => {
                    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
                });
            } else {
                await test.step('3) Verify login failure and warning message', async () => {
                    expect(await loginPage.isLoginErrorDisplayed()).toBeTruthy();
                    expect(await loginPage.getWarningMessage()).toContain('Warning: No match for E-Mail Address and/or Password.');
                    expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
                });
            }

            console.log(`✅ ✔️ Data-driven login row #${index + 1} completed successfully!`);
        });
    });
});
