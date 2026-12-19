/**
 * Test Case: Customer Registration – Frontend + Admin + MySQL End-to-End
 *
 * Tags: @master @regression @db @end-to-end
 *
 * Steps:
 * 1) Register a new customer through the frontend using dynamically generated data
 * 2) Verify the same customer in the OpenCart Admin Portal
 * 3) Verify the same customer in the oc_customer MySQL table
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

type CustomerRow = {
    firstname: string;
    lastname: string;
    email: string;
    status: number;
    date_added: Date;
};

test('Customer registration verified in Frontend, Admin and DB @master @regression @db @end-to-end', async ({
    homePage,
    registerPage,
    accountSuccessPage,
    adminLoginPage,
    adminDashboardPage,
    adminCustomersPage,
    adminCustomerEditPage,
}) => {
    test.setTimeout(180000);

    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin';
    const password = 'Test@1234';
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `${RandomDataUtil.getUsername()}${Date.now()}@example.com`,
        telephone: RandomDataUtil.getPhoneNumber(),
        password,
    };

    await test.step('1) Register a customer through the frontend', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();

        await homePage.goToRegister();
        await registerPage.completeRegistration(customer);

        expect(await accountSuccessPage.isAccountSuccessExists()).toBeTruthy();
    });

    await test.step('2) Verify the customer in the Admin Portal', async () => {
        await adminLoginPage.open();
        await adminLoginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);

        expect(await adminDashboardPage.isAdminDashboardExists()).toBeTruthy();

        await adminDashboardPage.goToCustomers();
        expect(await adminCustomersPage.isCustomersPageExists()).toBeTruthy();

        await adminCustomersPage.searchCustomerByEmail(customer.email);
        expect(await adminCustomersPage.isCustomerListed(customer.email)).toBeTruthy();

        await adminCustomersPage.openCustomerByEmail(customer.email);
        expect(await adminCustomerEditPage.isCustomerFormExists()).toBeTruthy();

        expect(await adminCustomerEditPage.getFirstName()).toBe(customer.firstName);
        expect(await adminCustomerEditPage.getLastName()).toBe(customer.lastName);
        expect(await adminCustomerEditPage.getEmail()).toBe(customer.email);
        expect(await adminCustomerEditPage.getStatus()).toBe('Enabled');
    });

    await test.step('3) Verify the customer in MySQL', async () => {
        const rows = await executeQuery(
            'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
            [customer.email]
        ) as CustomerRow[];

        expect(rows.length, 'Exactly one customer row should exist for the registered email').toBe(1);

        const row = rows[0];
        expect(row.firstname, 'DB first name should match the registered first name').toBe(customer.firstName);
        expect(row.lastname, 'DB last name should match the registered last name').toBe(customer.lastName);
        expect(row.email, 'DB email should match the registered email').toBe(customer.email);
        expect(Number(row.status), 'DB status should match the enabled registration status').toBe(1);
        expect(row.date_added, 'DB date_added should be present').toBeTruthy();
    });

    console.log('✅ ✔️ Customer verified across Frontend, Admin and MySQL successfully!');
});
