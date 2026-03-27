const express = require('express');
const cors = require('cors');
const { initDb, getPool } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Database
initDb();

// --- API ROUTES ---

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM products');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get a single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Submit an order (Checkout)
app.post('/api/orders', async (req, res) => {
    try {
        const {
            customerName, customerEmail, customerAddress, customerPhone,
            cartItems, totalPrice
        } = req.body;

        if (!customerName || !customerEmail || !customerAddress || !cartItems || !cartItems.length) {
            return res.status(400).json({ error: 'Missing required fields or empty cart' });
        }

        const pool = getPool();

        // Execute inside a transaction is ideal, but let's just do sequential queries for simplicity
        const [orderResult] = await pool.query(
            `INSERT INTO orders (customer_name, customer_email, customer_address, customer_phone, total_price) 
             VALUES (?, ?, ?, ?, ?)`,
            [customerName, customerEmail, customerAddress, customerPhone, totalPrice]
        );

        const orderId = orderResult.insertId;

        // Insert order items
        const orderItemsValues = cartItems.map(item => [orderId, item.id, item.quantity, item.price]);
        await pool.query(
            `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?`,
            [orderItemsValues]
        );

        res.status(201).json({ message: 'Order created successfully', orderId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
