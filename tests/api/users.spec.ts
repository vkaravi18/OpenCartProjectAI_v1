import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Users API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    // ---------------------------------------------------------
    // GET - All Users
    // ---------------------------------------------------------

    test('GET - All Users @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status(), 'Fetching all users should return 200').toBe(200);

        const users = await response.json();

        expect(Array.isArray(users), 'Users response should be an array').toBeTruthy();
        expect(users.length, 'Users array should not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // GET - User by ID
    // ---------------------------------------------------------

    test('GET - User by ID @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching a user by ID should return 200').toBe(200);

        const user = await response.json();

        expect(user.id, 'Returned user ID should match the requested ID').toBe(USER_ID);
        expect(user.email, 'User email should be present').toBeTruthy();
        expect(user.username, 'User username should be present').toBeTruthy();
    });

    // ---------------------------------------------------------
    // GET - Users with Limit
    // ---------------------------------------------------------

    test('GET - Users with Limit @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching users with a limit should return 200').toBe(200);

        const users = await response.json();

        expect(Array.isArray(users), 'Limited users response should be an array').toBeTruthy();
        expect(users.length, 'Returned user count should match the requested limit').toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Users Sorted Ascending
    // ---------------------------------------------------------

    test('GET - Sort Users Ascending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching users sorted ascending should return 200').toBe(200);

        const users = await response.json();
        const ids = users.map((user: any) => user.id);
        const expectedIds = [...ids].sort((a, b) => a - b);

        expect(ids, 'User IDs should be in ascending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // GET - Users Sorted Descending
    // ---------------------------------------------------------

    test('GET - Sort Users Descending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching users sorted descending should return 200').toBe(200);

        const users = await response.json();
        const ids = users.map((user: any) => user.id);
        const expectedIds = [...ids].sort((a, b) => b - a);

        expect(ids, 'User IDs should be in descending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // POST - Create User
    // ---------------------------------------------------------

    test('POST - Create User @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUserPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
            data: payload,
        });

        expect(response.status(), 'Creating a user should return 201').toBe(201);

        const created = await response.json();

        expect(created.id, 'Created user ID should be returned').toBeTruthy();
        expect(typeof created.id, 'Created user ID should be a number').toBe('number');
    });

    // ---------------------------------------------------------
    // PUT - Update User
    // ---------------------------------------------------------

    test('PUT - Update User @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));

        const response = await request.put(`${BASE_URL}${route}`, {
            data: payload,
        });

        expect(response.status(), 'Updating a user should return 200').toBe(200);

        const updated = await response.json();

        expect(updated.username, 'Updated username should reflect the requested change').toBe(payload.username);
        expect(updated.email, 'Updated email should reflect the submitted value').toBe(payload.email);
        expect(updated.name.firstname, 'Updated first name should reflect the submitted value')
            .toBe(payload.name.firstname);
    });

    // ---------------------------------------------------------
    // DELETE - Delete User
    // ---------------------------------------------------------

    test('DELETE - Delete User @master @regression @api', async ({ request }) => {

        const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));

        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Deleting a user should return 200').toBe(200);

        const responseText = (await response.text()).trim();
        if (responseText && responseText !== 'null') {
            const deleted = JSON.parse(responseText);
            expect(deleted.id, 'Deleted user ID should match the requested ID').toBe(USER_ID);
        }
    });
});
