
import mysql from 'mysql2/promise';

async function seed() {
    const db = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'o2group_db'
    });

    const product = {
        id: 'p1',
        company_id: 'c2', // O2 Tea
        product_name: 'Premium Darjeeling Tea',
        product_image_url: 'https://picsum.photos/seed/tea1/400/400',
        flipkart_url: 'https://flipkart.com',
        amazon_url: 'https://amazon.com',
        is_active: 1,
        sort_order: 1
    };

    await db.query(`
    INSERT INTO company_products 
    (id, company_id, product_name, product_image_url, flipkart_url, amazon_url, is_active, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE product_name=VALUES(product_name)
  `, Object.values(product));

    console.log('Product seeded');
    await db.end();
}

seed();
