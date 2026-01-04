
import mysql from 'mysql2/promise';

async function migrate() {
    const db = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'o2group_db'
    });

    try {
        await db.query(`
      ALTER TABLE company_products 
      ADD COLUMN is_featured TINYINT DEFAULT 0,
      ADD COLUMN badges LONGTEXT
    `);
        console.log('✅ Columns added successfully');
    } catch (err) {
        if (err.code === 'ER_DUP_FIELDNAME') {
            console.log('ℹ️ Columns already exist');
        } else {
            console.error('❌ Migration failed:', err.message);
        }
    }

    await db.end();
}

migrate();
