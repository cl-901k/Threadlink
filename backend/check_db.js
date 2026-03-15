const { query } = require('./db');
const checkProducts = async () => {
  try {
    const res = await query('SELECT count(*) FROM products');
    console.log('Total products in DB:', res.rows[0].count);
    const active = await query('SELECT count(*) FROM products WHERE status = $1', ['active']);
    console.log('Active products in DB:', active.rows[0].count);
    const sample = await query('SELECT * FROM products LIMIT 5');
    console.log('Sample products:', sample.rows);
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
};
checkProducts();
