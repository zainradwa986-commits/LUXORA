const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'luxora_db',
    port: process.env.DB_PORT || 3306
};

let pool;

const initDb = async () => {
    try {
        // First, connect without database to create it if it doesn't exist
        const connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password,
            port: dbConfig.port
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\`;`);
        await connection.end();

        // Now create the pool with the database selected
        pool = mysql.createPool(dbConfig);
        console.log('Connected to MySQL database.');

        // Initialize tables
        await pool.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                image VARCHAR(255),
                category VARCHAR(100),
                featured BOOLEAN DEFAULT FALSE
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                customer_name VARCHAR(255) NOT NULL,
                customer_email VARCHAR(255) NOT NULL,
                customer_address TEXT NOT NULL,
                customer_phone VARCHAR(50) NOT NULL,
                total_price DECIMAL(10, 2) NOT NULL,
                order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT,
                product_id INT,
                quantity INT,
                price DECIMAL(10, 2),
                FOREIGN KEY (order_id) REFERENCES orders(id),
                FOREIGN KEY (product_id) REFERENCES products(id)
            )
        `);

        // Seed products if empty
        const [rows] = await pool.query('SELECT COUNT(*) as count FROM products');
        if (rows[0].count === 0) {
            const initialProducts = [
                ["Minimalist Watch", "A sleek, modern watch with a genuine leather strap and minimal dial.", 129.99, "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600", "Accessories", true],
                ["Classic Sunglasses", "Premium polarized sunglasses offering 100% UV protection.", 89.50, "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600", "Accessories", true],
                ["Leather Tote Bag", "Handcrafted premium leather tote bag with spacious interior.", 195.00, "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=600", "Bags", true],
                ["Wireless Headphones", "Noise-canceling over-ear headphones with 30-hour battery life.", 249.99, "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600", "Electronics", true],
                ["Silk Scarf", "Luxurious 100% silk scarf with a contemporary print.", 45.00, "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=600", "Clothing", false],
                ["Smart Home Hub", "Control your home seamlessly with our elegant smart hub.", 149.00, "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=600", "Electronics", false],
                ["Ceramic Coffee Mug", "Handmade ceramic mug with a smooth matte finish.", 24.00, "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=600", "Home", false],
                ["Perfume - Noir", "A captivating fragrance featuring notes of sandalwood and vanilla.", 85.00, "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600", "Beauty", true]
            ];

            const insertQuery = 'INSERT INTO products (name, description, price, image, category, featured) VALUES ?';
            await pool.query(insertQuery, [initialProducts]);
            console.log('Seeded initial products data.');
        }

    } catch (error) {
        console.error('Database initialization failed:', error.message);
        console.error('Please ensure MySQL is running and the credentials in .env are correct.');
    }
};

const getPool = () => {
    if (!pool) {
        throw new Error('Database pool has not been initialized. Ensure initDb is called first.');
    }
    return pool;
};

module.exports = { initDb, getPool };
