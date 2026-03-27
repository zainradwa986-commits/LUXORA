const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'luxora_db',
    port: process.env.DB_PORT || 3306
};

async function seed() {
    try {
        const pool = mysql.createPool(dbConfig);
        const newProducts = [
            ["Velvet Accent Chair", "Plush velvet armchair with golden legs.", 499.00, "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=600", "Home", true],
            ["Gold Pendant Necklace", "Minimalist 18k solid gold pendant.", 299.00, "https://images.unsplash.com/photo-1599643478514-4a4208bd45c7?auto=format&fit=crop&q=80&w=600", "Accessories", false],
            ["Artisan Leather Wallet", "Slim bifold wallet made from full-grain leather.", 120.00, "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=600", "Accessories", false],
            ["Elegance Floor Lamp", "Modern standing lamp with warm ambient glow.", 340.00, "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600", "Home", true],
            ["Signature Cufflinks", "Sterling silver cufflinks for formal attire.", 145.00, "https://images.unsplash.com/photo-1614725354921-2a6cbedeec84?auto=format&fit=crop&q=80&w=600", "Accessories", false],
            ["Premium Yoga Mat", "Eco-friendly, slip-resistant yoga mat with alignment lines.", 95.00, "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600", "Fitness", false],
            ["Espresso Machine", "Professional-grade home espresso maker.", 1250.00, "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&q=80&w=600", "Home", true],
            ["Cashmere Blend Throw", "Ultra-soft and warm blanket ideal for lounging.", 210.00, "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=600", "Home", false]
        ];
        await pool.query('INSERT INTO products (name, description, price, image, category, featured) VALUES ?', [newProducts]);
        console.log("Seeded " + newProducts.length + " more products.");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
seed();
