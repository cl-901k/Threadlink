const { query } = require('./db');

const setupDatabase = async () => {
  try {
    console.log('🏗️ Setting up database tables...');

    // Users Table
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Products Table
    await query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        price DECIMAL(10, 2) NOT NULL,
        stock INTEGER DEFAULT 0,
        sold INTEGER DEFAULT 0,
        views INTEGER DEFAULT 0,
        revenue DECIMAL(15, 2) DEFAULT 0,
        image TEXT,
        status VARCHAR(50) DEFAULT 'active',
        discount_price DECIMAL(10, 2),
        on_sale BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Ensure all columns exist (for cases where table existed before certain columns were added)
    const productColumns = await query("SELECT column_name FROM information_schema.columns WHERE table_name = 'products'");
    const existingColumns = productColumns.rows.map(r => r.column_name);
    
    if (!existingColumns.includes('on_sale')) {
      console.log('Adding missing on_sale column...');
      await query("ALTER TABLE products ADD COLUMN on_sale BOOLEAN DEFAULT FALSE");
    }
    if (!existingColumns.includes('discount_price')) {
      console.log('Adding missing discount_price column...');
      await query("ALTER TABLE products ADD COLUMN discount_price DECIMAL(10, 2)");
    }

    // Orders Table (simplified for now)
    await query(`
      CREATE TABLE IF NOT EXISTS orders (
        id VARCHAR(50) PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        items_count INTEGER DEFAULT 1,
        total_amount DECIMAL(15, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'paid',
        payment_method VARCHAR(50) DEFAULT 'M-Pesa',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Check if products exist, if not insert initial data
    const res = await query('SELECT COUNT(*) FROM products');
    if (parseInt(res.rows[0].count) === 0) {
      console.log('📦 Seeding initial product data...');
      const initialProducts = [
        ['Premium Cotton T-Shirt', 'Men', 2499, 45, 128, 2345, 319872, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab', 'active'],
        ['Designer Denim Jacket', 'Men', 5999, 12, 89, 1876, 534911, 'https://images.unsplash.com/photo-1551028719-00167b16eac5', 'active'],
        ['Summer Dress', 'Women', 3499, 28, 156, 3210, 545844, 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43', 'active'],
        ['Casual Hoodie', 'Unisex', 4499, 0, 67, 1543, 301433, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', 'out_of_stock'],
        ['Leather Sandals', 'Women', 2899, 34, 92, 1876, 266708, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2', 'active'],
        ['African Print Shirt', 'Men', 3999, 18, 76, 2098, 303924, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c', 'active'],
        ['Silk Scarf', 'Accessories', 1200, 50, 45, 800, 54000, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3', 'active'],
        ['Gold Plated Necklace', 'Accessories', 4500, 15, 20, 1500, 90000, 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338', 'active'],
        ['Running Shoes Pro', 'Footwear', 8500, 25, 110, 5000, 935000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'active'],
        ['Leather Boots', 'Footwear', 12000, 10, 5, 2000, 60000, 'https://images.unsplash.com/photo-1520639889313-7272175b1c39', 'active'],
        ['Cotton Chinos', 'Men', 3500, 30, 40, 1200, 140000, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a', 'active'],
        ['Linen Shirt', 'Men', 4200, 20, 15, 900, 63000, 'https://images.unsplash.com/photo-1594932224458-040243467610', 'active'],
        ['Pleated Skirt', 'Women', 3800, 22, 35, 1100, 133000, 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee', 'active'],
        ['Woolen Sweater', 'Unisex', 5500, 15, 10, 600, 55000, 'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5', 'active'],
        ['Leather Wallet', 'Accessories', 2500, 40, 60, 2500, 150000, 'https://images.unsplash.com/photo-1627123424574-724758594e93', 'active'],
        ['Tote Bag', 'Accessories', 3200, 35, 25, 1800, 80000, 'https://images.unsplash.com/photo-1544816155-12df9643f363', 'active'],
        ['Canvas Sneakers', 'Footwear', 4500, 50, 80, 4000, 360000, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77', 'active'],
        ['Denim Shorts', 'Women', 2800, 25, 45, 1300, 126000, 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b', 'active'],
        ['Silk Blouse', 'Women', 5200, 12, 8, 700, 41600, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa', 'active'],
        ['Sports Watch', 'Accessories', 7500, 18, 12, 2200, 90000, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', 'active'],
        ['Leather Belt', 'Accessories', 1800, 60, 100, 3500, 180000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 'active'],
        ['Beanie Hat', 'Accessories', 950, 100, 200, 5000, 190000, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', 'active'],
        ['Trench Coat', 'Women', 15000, 8, 3, 1000, 45000, 'https://images.unsplash.com/photo-1591047139829-d91aec16adbb', 'active'],
        ['Polo Shirt', 'Men', 3200, 40, 70, 2500, 224000, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820', 'active'],
        ['Sun Hat', 'Accessories', 1500, 30, 15, 800, 22500, 'https://images.unsplash.com/photo-1521369909029-2afed882baee', 'active']
      ];

      for (const p of initialProducts) {
        await query(
          'INSERT INTO products (name, category, price, stock, sold, views, revenue, image, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
          p
        );
      }
    }

    console.log('✅ Database tables ready!');
  } catch (err) {
    console.error('❌ Database setup error:', err);
  }
};

setupDatabase();
