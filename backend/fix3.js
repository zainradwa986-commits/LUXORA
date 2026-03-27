const mysql = require('mysql2/promise');
require('dotenv').config();

async function fix() {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'luxora_db'
        });

        await pool.query(
            "UPDATE products SET image = 'https://placehold.co/600x800/101010/d4af37?text=Luxury+Necklace' WHERE name LIKE '%Pendant Necklace%'"
        );

        await pool.query(
            "UPDATE products SET image = 'https://placehold.co/600x800/101010/d4af37?text=Gold+Cufflinks' WHERE name LIKE '%Cufflinks%'"
        );

        console.log("Images reliably replaced with aesthetic placeholders.");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
fix();
