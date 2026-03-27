const mysql = require('mysql2/promise');
require('dotenv').config();

async function fix() {
    try {
        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'luxora_db',
            port: process.env.DB_PORT || 3306
        });

        // Very robust image of a luxury necklace from Unsplash
        await pool.query(
            "UPDATE products SET image = 'https://images.unsplash.com/photo-1535632066939-bf89e249d97a?auto=format&fit=crop&q=80&w=600' WHERE name LIKE '%Pendant Necklace%'"
        );

        console.log("Image updated successfully.");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
fix();
