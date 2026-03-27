const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'luxora_db',
    port: process.env.DB_PORT || 3306
};

async function fix() {
    try {
        const pool = mysql.createPool(dbConfig);

        await pool.query(
            "UPDATE products SET image = 'https://images.unsplash.com/photo-1599643478514-4a4208bd45c7?auto=format&fit=crop&q=80&w=600' WHERE name = 'Gold Pendant Necklace'"
        );

        await pool.query(
            "UPDATE products SET image = 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600' WHERE name = 'Signature Cufflinks'"
        );

        console.log("Images fixed successfully.");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
fix();
