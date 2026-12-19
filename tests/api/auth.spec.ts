import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

// override is required because Windows already defines USERNAME (the OS user),
// which would otherwise shadow the API credential defined in .env
dotenv.config({ override: true });

test.describe('Authentication API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.USERNAME || 'mor_2314';
    const PASSWORD = process.env.PASSWORD || '83r5^_';

    // ---------------------------------------------------------
    // POST - Successful Login
    // ---------------------------------------------------------

    test('POST - Successful Login @master @sanity @api', async ({ request }) => {

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD },
        });

        expect(response.status(), 'Valid credentials should return 201').toBe(201);

        const responseBody = await response.json();

        expect(responseBody.token, 'Authentication token should be present').toBeTruthy();
        expect(typeof responseBody.token, 'Authentication token should be a string').toBe('string');
        expect(responseBody.token.length, 'Authentication token should not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // POST - Invalid Login
    // ---------------------------------------------------------

    test('POST - Invalid Login @master @sanity @api', async ({ request }) => {

        const payload = RandomDataUtil.generateInvalidLoginPayload();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: payload,
        });

        expect(response.status(), 'Invalid credentials should return 401').toBe(401);

        const responseBody = (await response.text()).trim();

        expect(responseBody, 'Invalid login should return the expected error message')
            .toBe('username or password is incorrect');
    });
});
