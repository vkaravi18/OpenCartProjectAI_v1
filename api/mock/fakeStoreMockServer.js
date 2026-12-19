const http = require('http');

const PORT = Number(process.env.MOCK_API_PORT || 6400);
const VALID_USERNAME = process.env.MOCK_API_USERNAME || 'mor_2314';
const VALID_PASSWORD = process.env.MOCK_API_PASSWORD || '83r5^_';

let nextProductId = 11;
let nextUserId = 6;
let nextCartId = 6;

const products = [
    { id: 1, title: 'Fjallraven - Foldsack No. 1 Backpack', price: 109.95, description: 'Your perfect pack for everyday use', category: "men's clothing", image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg', rating: { rate: 3.9, count: 120 } },
    { id: 2, title: 'Mens Casual Premium Slim Fit T-Shirts', price: 22.3, description: 'Slim-fitting style', category: "men's clothing", image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg', rating: { rate: 4.1, count: 259 } },
    { id: 3, title: 'Mens Cotton Jacket', price: 55.99, description: 'Great outerwear jackets', category: "men's clothing", image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg', rating: { rate: 4.7, count: 500 } },
    { id: 4, title: 'Mens Casual Slim Fit', price: 15.99, description: 'The color could be slightly different', category: "men's clothing", image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg', rating: { rate: 2.1, count: 430 } },
    { id: 5, title: "John Hardy Women's Legends Naga Bracelet", price: 695, description: 'Inspired by the legendary dragon', category: 'jewelery', image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg', rating: { rate: 4.6, count: 400 } },
    { id: 6, title: 'Solid Gold Petite Micropave', price: 168, description: 'Satisfaction guaranteed', category: 'jewelery', image: 'https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg', rating: { rate: 3.9, count: 70 } },
    { id: 7, title: "MBJ Women's Solid Short Sleeve Boat Neck", price: 9.99, description: '95% rayon, 5% spandex', category: "women's clothing", image: 'https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_.jpg', rating: { rate: 4.7, count: 130 } },
    { id: 8, title: 'WD 2TB Portable External Hard Drive', price: 64, description: 'USB 3.0 and USB 2.0 compatibility', category: 'electronics', image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg', rating: { rate: 3.3, count: 203 } },
    { id: 9, title: 'Dell XPS 13 9370 Laptop', price: 999.99, description: '13.3-inch 4K display', category: 'electronics', image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg', rating: { rate: 4.2, count: 89 } },
    { id: 10, title: 'SanDisk SSD PLUS 1TB Internal SSD', price: 109, description: 'Easy upgrade for faster boot up', category: 'electronics', image: 'https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg', rating: { rate: 2.9, count: 340 } },
];

const users = [
    { id: 1, email: 'john@gmail.com', username: 'johnd', password: 'm38rmF$', name: { firstname: 'john', lastname: 'doe' }, address: { city: 'kilcoole', street: '7835 new road', number: 3, zipcode: '12926-3874', geolocation: { lat: '-37.3159', long: '81.1496' } }, phone: '1-570-236-7033', __v: 0 },
    { id: 2, email: 'morrison@gmail.com', username: 'mor_2314', password: '83r5^_', name: { firstname: 'david', lastname: 'morrison' }, address: { city: 'Cullman', street: '9177 East Road', number: 970, zipcode: '19191', geolocation: { lat: '-38.3159', long: '83.1496' } }, phone: '1-570-236-7034', __v: 0 },
    { id: 3, email: 'kevin@gmail.com', username: 'kevinryan', password: 'kev02937@', name: { firstname: 'kevin', lastname: 'ryan' }, address: { city: 'Slater', street: '19387 Union St', number: 398, zipcode: '14191', geolocation: { lat: '-39.3159', long: '84.1496' } }, phone: '1-570-236-7035', __v: 0 },
    { id: 4, email: 'don@gmail.com', username: 'donero', password: 'ewedon', name: { firstname: 'don', lastname: 'romer' }, address: { city: 'Topeka', street: '9967 Center St', number: 116, zipcode: '45391', geolocation: { lat: '-40.3159', long: '85.1496' } }, phone: '1-570-236-7036', __v: 0 },
    { id: 5, email: 'derek@gmail.com', username: 'derek', password: 'jklg*_56', name: { firstname: 'derek', lastname: 'powell' }, address: { city: 'San Antonio', street: '1300 Marshall St', number: 812, zipcode: '15591', geolocation: { lat: '-41.3159', long: '86.1496' } }, phone: '1-570-236-7037', __v: 0 },
];

const carts = [
    { id: 1, userId: 1, date: '2020-01-15T10:00:00.000Z', products: [{ productId: 1, quantity: 4 }, { productId: 2, quantity: 1 }], __v: 0 },
    { id: 2, userId: 1, date: '2020-05-20T12:30:00.000Z', products: [{ productId: 3, quantity: 2 }], __v: 0 },
    { id: 3, userId: 2, date: '2021-03-10T09:00:00.000Z', products: [{ productId: 4, quantity: 1 }], __v: 0 },
    { id: 4, userId: 1, date: '2019-05-01T08:15:00.000Z', products: [{ productId: 5, quantity: 3 }], __v: 0 },
    { id: 5, userId: 2, date: '2020-10-10T23:00:00.000Z', products: [{ productId: 6, quantity: 5 }], __v: 0 },
];

function sortAndLimit(items, query) {
    let result = [...items];
    const order = query.get('sort');
    if (order === 'asc') result.sort((a, b) => a.id - b.id);
    if (order === 'desc') result.sort((a, b) => b.id - a.id);
    const limit = query.get('limit');
    if (limit !== null) result = result.slice(0, Number(limit));
    return result;
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', (chunk) => { raw += chunk; });
        req.on('end', () => {
            if (!raw) return resolve({});
            try { resolve(JSON.parse(raw)); } catch (error) { reject(error); }
        });
        req.on('error', reject);
    });
}

function sendJson(res, status, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(body);
}

function sendText(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain', 'Access-Control-Allow-Origin': '*' });
    res.end(text);
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const query = url.searchParams;
    const method = req.method;

    try {
        if (method === 'POST' && path === '/auth/login') {
            const body = await readBody(req);
            if (body.username === VALID_USERNAME && body.password === VALID_PASSWORD) {
                return sendJson(res, 201, { token: 'mock.jwt.token' });
            }
            return sendText(res, 401, 'username or password is incorrect');
        }

        if (method === 'GET' && path === '/products') {
            return sendJson(res, 200, sortAndLimit(products, query));
        }
        if (method === 'GET' && path === '/products/categories') {
            return sendJson(res, 200, [...new Set(products.map((p) => p.category))]);
        }
        const productCategory = path.match(/^\/products\/category\/(.+)$/);
        if (method === 'GET' && productCategory) {
            const category = decodeURIComponent(productCategory[1]);
            return sendJson(res, 200, products.filter((p) => p.category === category));
        }
        const productIdMatch = path.match(/^\/products\/(\d+)$/);
        if (productIdMatch) {
            const id = Number(productIdMatch[1]);
            const existing = products.find((p) => p.id === id);
            if (method === 'GET') {
                return existing ? sendJson(res, 200, existing) : sendJson(res, 404, { message: 'Product not found' });
            }
            if (method === 'PUT') {
                if (!existing) return sendJson(res, 404, { message: 'Product not found' });
                const body = await readBody(req);
                Object.assign(existing, body, { id });
                return sendJson(res, 200, existing);
            }
            if (method === 'DELETE') {
                if (!existing) return sendJson(res, 404, { message: 'Product not found' });
                return sendJson(res, 200, existing);
            }
        }
        if (method === 'POST' && path === '/products') {
            const body = await readBody(req);
            const created = { ...body, id: nextProductId++, rating: body.rating || { rate: 0, count: 0 } };
            products.push(created);
            return sendJson(res, 201, created);
        }

        if (method === 'GET' && path === '/users') {
            return sendJson(res, 200, sortAndLimit(users, query));
        }
        const userIdMatch = path.match(/^\/users\/(\d+)$/);
        if (userIdMatch) {
            const id = Number(userIdMatch[1]);
            const existing = users.find((u) => u.id === id);
            if (method === 'GET') {
                return existing ? sendJson(res, 200, existing) : sendJson(res, 404, { message: 'User not found' });
            }
            if (method === 'PUT') {
                if (!existing) return sendJson(res, 404, { message: 'User not found' });
                const body = await readBody(req);
                Object.assign(existing, body, { id });
                return sendJson(res, 200, existing);
            }
            if (method === 'DELETE') {
                if (!existing) return sendJson(res, 404, { message: 'User not found' });
                return sendJson(res, 200, existing);
            }
        }
        if (method === 'POST' && path === '/users') {
            const body = await readBody(req);
            const created = { ...body, id: nextUserId++, __v: 0 };
            users.push(created);
            return sendJson(res, 201, created);
        }

        if (method === 'GET' && path === '/carts') {
            const startdate = query.get('startdate');
            const enddate = query.get('enddate');
            if (startdate || enddate) {
                const start = startdate ? new Date(`${startdate}T00:00:00.000Z`).getTime() : -Infinity;
                const end = enddate ? new Date(`${enddate}T23:59:59.999Z`).getTime() : Infinity;
                const filtered = carts.filter((cart) => {
                    const time = new Date(cart.date).getTime();
                    return time >= start && time <= end;
                });
                return sendJson(res, 200, filtered);
            }
            return sendJson(res, 200, sortAndLimit(carts, query));
        }
        const userCartMatch = path.match(/^\/carts\/user\/(\d+)$/);
        if (method === 'GET' && userCartMatch) {
            const userId = Number(userCartMatch[1]);
            return sendJson(res, 200, carts.filter((cart) => cart.userId === userId));
        }
        const cartIdMatch = path.match(/^\/carts\/(\d+)$/);
        if (cartIdMatch) {
            const id = Number(cartIdMatch[1]);
            const existing = carts.find((c) => c.id === id);
            if (method === 'GET') {
                return existing ? sendJson(res, 200, existing) : sendJson(res, 404, { message: 'Cart not found' });
            }
            if (method === 'PUT') {
                if (!existing) return sendJson(res, 404, { message: 'Cart not found' });
                const body = await readBody(req);
                Object.assign(existing, body, { id });
                return sendJson(res, 200, existing);
            }
            if (method === 'DELETE') {
                if (!existing) return sendJson(res, 404, { message: 'Cart not found' });
                return sendJson(res, 200, existing);
            }
        }
        if (method === 'POST' && path === '/carts') {
            const body = await readBody(req);
            const created = { ...body, id: nextCartId++, __v: 0 };
            carts.push(created);
            return sendJson(res, 201, created);
        }

        return sendJson(res, 404, { message: 'Not found' });
    } catch (error) {
        return sendJson(res, 400, { message: 'Invalid request body' });
    }
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Mock FakeStoreAPI listening on http://127.0.0.1:${PORT}`);
});
