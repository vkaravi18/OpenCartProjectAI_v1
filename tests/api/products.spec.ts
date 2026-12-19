import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Products API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const CATEGORY = 'electronics';

    // ---------------------------------------------------------
    // GET - All Products
    // ---------------------------------------------------------

    test('GET - All Products @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'Fetching all products should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Products response should be an array').toBeTruthy();
        expect(products.length, 'Products array should not be empty').toBeGreaterThan(0);

        products.forEach((product: any, index: number) => {
            expect(typeof product.id, `Product[${index}] id should be a number`).toBe('number');
            expect(typeof product.title, `Product[${index}] title should be a string`).toBe('string');
            expect(typeof product.price, `Product[${index}] price should be a number`).toBe('number');
            expect(typeof product.category, `Product[${index}] category should be a string`).toBe('string');
            expect(typeof product.image, `Product[${index}] image should be a string`).toBe('string');
        });
    });

    // ---------------------------------------------------------
    // GET - Product by ID
    // ---------------------------------------------------------

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching a product by ID should return 200').toBe(200);

        const product = await response.json();

        expect(product.id, 'Returned product ID should match the requested ID').toBe(PRODUCT_ID);
        expect(product.title, 'Product title should be present').toBeTruthy();
        expect(typeof product.price, 'Product price should be a number').toBe('number');
        expect(product.category, 'Product category should be present').toBeTruthy();
        expect(product.image, 'Product image should be present').toBeTruthy();
    });

    // ---------------------------------------------------------
    // GET - Products with Limit
    // ---------------------------------------------------------

    test('GET - Products with Limit @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching products with a limit should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Limited products response should be an array').toBeTruthy();
        expect(products.length, 'Returned product count should match the requested limit').toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Products Sorted Ascending
    // ---------------------------------------------------------

    test('GET - Sort Products Ascending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching products sorted ascending should return 200').toBe(200);

        const products = await response.json();
        const ids = products.map((product: any) => product.id);
        const expectedIds = [...ids].sort((a, b) => a - b);

        expect(ids, 'Product IDs should be in ascending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // GET - Products Sorted Descending
    // ---------------------------------------------------------

    test('GET - Sort Products Descending @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching products sorted descending should return 200').toBe(200);

        const products = await response.json();
        const ids = products.map((product: any) => product.id);
        const expectedIds = [...ids].sort((a, b) => b - a);

        expect(ids, 'Product IDs should be in descending order').toEqual(expectedIds);
    });

    // ---------------------------------------------------------
    // GET - All Product Categories
    // ---------------------------------------------------------

    test('GET - All Product Categories @master @sanity @api', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'Fetching all categories should return 200').toBe(200);

        const categories = await response.json();

        expect(Array.isArray(categories), 'Categories response should be an array').toBeTruthy();
        expect(categories.length, 'Categories array should not be empty').toBeGreaterThan(0);
    });

    // ---------------------------------------------------------
    // GET - Products by Category
    // ---------------------------------------------------------

    test('GET - Products by Category @master @sanity @api', async ({ request }) => {

        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY);

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Fetching products by category should return 200').toBe(200);

        const products = await response.json();

        expect(Array.isArray(products), 'Category products response should be an array').toBeTruthy();
        expect(products.length, 'Category products array should not be empty').toBeGreaterThan(0);

        products.forEach((product: any, index: number) => {
            expect(product.category, `Product[${index}] should belong to '${CATEGORY}'`).toBe(CATEGORY);
        });
    });

    // ---------------------------------------------------------
    // POST - Create Product
    // ---------------------------------------------------------

    test('POST - Create Product @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateProductPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: payload,
        });

        expect(response.status(), 'Creating a product should return 201').toBe(201);

        const created = await response.json();

        expect(created.id, 'Created product ID should be returned').toBeTruthy();
        expect(created.title, 'Created product title should match the submitted title').toBe(payload.title);
        expect(created.price, 'Created product price should match the submitted price').toBe(payload.price);
        expect(created.category, 'Created product category should match the submitted category').toBe(payload.category);
    });

    // ---------------------------------------------------------
    // PUT - Update Product
    // ---------------------------------------------------------

    test('PUT - Update Product @master @regression @api', async ({ request }) => {

        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.put(`${BASE_URL}${route}`, {
            data: payload,
        });

        expect(response.status(), 'Updating a product should return 200').toBe(200);

        const updated = await response.json();

        expect(updated.id, 'Updated product ID should match the requested ID').toBe(PRODUCT_ID);
        expect(updated.title, 'Updated product title should reflect the requested change').toBe(payload.title);
        expect(updated.price, 'Updated product price should reflect the requested change').toBe(payload.price);
    });

    // ---------------------------------------------------------
    // DELETE - Delete Product
    // ---------------------------------------------------------

    test('DELETE - Delete Product @master @regression @api', async ({ request }) => {

        const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Deleting a product should return 200').toBe(200);

        const responseText = (await response.text()).trim();
        if (responseText && responseText !== 'null') {
            const deleted = JSON.parse(responseText);
            expect(deleted.id, 'Deleted product ID should match the requested ID').toBe(PRODUCT_ID);
        }
    });
});
