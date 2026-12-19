import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Carts API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-10-10';

    // ---------------------------------------------------------
    // GET - All Carts
    // ---------------------------------------------------------

    test('GET - All Carts @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status(), 'Fetching all carts should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Carts response should be an array').toBeTruthy();
        expect(carts.length, 'Carts array should not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // GET - Cart by ID
    // ---------------------------------------------------------

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching a cart by ID should return 200').toBe(200);

        const cart = await response.json();

        expect(cart.id, 'Returned cart ID should match the requested ID').toBe(CART_ID);
        expect(Array.isArray(cart.products), 'Cart should contain a products array').toBeTruthy();
    });

    // ---------------------------------------------------------
    // GET - Carts by Date Range
    // ---------------------------------------------------------

    test('GET - Carts by Date Range @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching carts by date range should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Date range carts response should be an array').toBeTruthy();

        const start = new Date(`${START_DATE}T00:00:00.000Z`).getTime();
        const end = new Date(`${END_DATE}T23:59:59.999Z`).getTime();

        carts.forEach((cart: any, index: number) => {
            const cartTime = new Date(cart.date).getTime();
            expect(cartTime, `Cart[${index}] date should not be before the start date`).toBeGreaterThanOrEqual(start);
            expect(cartTime, `Cart[${index}] date should not be after the end date`).toBeLessThanOrEqual(end);
        });
    });

    // ---------------------------------------------------------
    // GET - User Cart
    // ---------------------------------------------------------

    test('GET - User Cart @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching a user cart should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'User cart response should be an array').toBeTruthy();

        carts.forEach((cart: any, index: number) => {
            expect(cart.userId, `Cart[${index}] should belong to the requested user`).toBe(USER_ID);
        });
    });

    // ---------------------------------------------------------
    // GET - Carts with Limit
    // ---------------------------------------------------------

    test('GET - Carts with Limit @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching carts with a limit should return 200').toBe(200);

        const carts = await response.json();

        expect(Array.isArray(carts), 'Limited carts response should be an array').toBeTruthy();
        expect(carts.length, 'Returned cart count should match the requested limit').toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Carts Sorted Ascending
    // ---------------------------------------------------------

    test('GET - Sort Carts Ascending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching carts sorted ascending should return 200').toBe(200);

        const carts = await response.json();
        const ids = carts.map((cart: any) => cart.id);
        const expectedIds = [...ids].sort((a, b) => a - b);

        expect(ids, 'Cart IDs should be in ascending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // GET - Carts Sorted Descending
    // ---------------------------------------------------------

    test('GET - Sort Carts Descending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching carts sorted descending should return 200').toBe(200);

        const carts = await response.json();
        const ids = carts.map((cart: any) => cart.id);
        const expectedIds = [...ids].sort((a, b) => b - a);

        expect(ids, 'Cart IDs should be in descending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // POST - Create Cart
    // ---------------------------------------------------------

    test('POST - Create Cart @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateCartPayload(USER_ID);

        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
            data: payload,
        });

        expect(response.status(), 'Creating a cart should return 201').toBe(201);

        const created = await response.json();

        expect(created.id, 'Created cart ID should be returned').toBeTruthy();
        expect(created.userId, 'Created cart user ID should match the submitted user').toBe(USER_ID);
        expect(created.products, 'Created cart products should match the submitted products').toEqual(payload.products);
    });

    // ---------------------------------------------------------
    // PUT - Update Cart
    // ---------------------------------------------------------

    test('PUT - Update Cart @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const updatedQuantity = payload.products[0].quantity + 3;
        const updatePayload = {
            ...payload,
            products: [{ productId: payload.products[0].productId, quantity: updatedQuantity }],
        };
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));

        const response = await request.put(`${BASE_URL}${route}`, {
            data: updatePayload,
        });

        expect(response.status(), 'Updating a cart should return 200').toBe(200);

        const updated = await response.json();

        expect(updated.id, 'Updated cart ID should match the requested ID').toBe(CART_ID);
        expect(updated.products[0].quantity, 'Updated product quantity should reflect the requested change')
            .toBe(updatedQuantity);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Cart
    // ---------------------------------------------------------

    test('DELETE - Delete Cart @master @regression @api', async ({ request }) => {

        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));

        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Deleting a cart should return 200').toBe(200);

        const responseText = (await response.text()).trim();
        if (responseText && responseText !== 'null') {
            const deleted = JSON.parse(responseText);
            expect(deleted.id, 'Deleted cart ID should match the requested ID').toBe(CART_ID);
        }
    });
});
