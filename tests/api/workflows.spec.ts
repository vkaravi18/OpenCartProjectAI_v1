import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('End-to-End API Workflows', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    // ---------------------------------------------------------
    // Product CRUD Workflow
    // ---------------------------------------------------------

    test('WORKFLOW - Product CRUD @master @regression @api', async ({ request }) => {

        // CREATE
        const createPayload = RandomDataUtil.generateProductPayload();

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: createPayload,
        });

        expect(createResponse.status(), 'Creating a product should return 201').toBe(201);

        const created = await createResponse.json();
        expect(created.id, 'Created product ID should be returned').toBeTruthy();

        const productId = created.id;

        // UPDATE
        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));

        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });

        expect(updateResponse.status(), 'Updating the created product should return 200').toBe(200);

        const updated = await updateResponse.json();
        expect(updated.id, 'Updated product ID should match the created product ID').toBe(productId);
        expect(updated.title, 'Updated product title should reflect the requested change').toBe(updatePayload.title);

        // DELETE
        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(productId));

        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Deleting the created product should return 200').toBe(200);
    });

    // ---------------------------------------------------------
    // User CRUD Workflow
    // ---------------------------------------------------------

    test('WORKFLOW - User CRUD @master @regression @api', async ({ request }) => {

        // CREATE
        const createPayload = RandomDataUtil.generateUserPayload();

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
            data: createPayload,
        });

        expect(createResponse.status(), 'Creating a user should return 201').toBe(201);

        const created = await createResponse.json();
        expect(created.id, 'Created user ID should be returned').toBeTruthy();

        const userId = created.id;

        // UPDATE
        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace('{id}', String(userId));

        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });

        expect(updateResponse.status(), 'Updating the created user should return 200').toBe(200);

        const updated = await updateResponse.json();
        expect(updated.username, 'Updated username should reflect the requested change').toBe(updatePayload.username);

        // DELETE
        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(userId));

        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Deleting the created user should return 200').toBe(200);
    });

    // ---------------------------------------------------------
    // Cart CRUD Workflow
    // ---------------------------------------------------------

    test('WORKFLOW - Cart CRUD @master @regression @api', async ({ request }) => {

        // CREATE
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
            data: createPayload,
        });

        expect(createResponse.status(), 'Creating a cart should return 201').toBe(201);

        const created = await createResponse.json();
        expect(created.id, 'Created cart ID should be returned').toBeTruthy();
        expect(created.userId, 'Created cart user ID should match the submitted user').toBe(USER_ID);
        expect(created.products, 'Created cart products should match the submitted products').toEqual(createPayload.products);

        const cartId = created.id;

        // UPDATE
        const updatedQuantity = createPayload.products[0].quantity + 3;
        const updatePayload = {
            ...createPayload,
            products: [{ productId: createPayload.products[0].productId, quantity: updatedQuantity }],
        };
        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(cartId));

        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatePayload,
        });

        expect(updateResponse.status(), 'Updating the created cart should return 200').toBe(200);

        const updated = await updateResponse.json();
        expect(updated.id, 'Updated cart ID should match the created cart ID').toBe(cartId);
        expect(updated.products[0].quantity, 'Updated product quantity should reflect the requested change')
            .toBe(updatedQuantity);

        // DELETE
        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(cartId));

        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Deleting the created cart should return 200').toBe(200);
    });
});
