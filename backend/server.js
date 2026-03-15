const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const db = require('./db');
require('./initDb'); // Initialize database tables

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Configuration
const USE_SIMULATION = true; // Set to false when Daraja API is working

console.log('🚀 ThreadLink Backend Server');
console.log('=================================');
console.log(`📍 Mode: ${USE_SIMULATION ? 'SIMULATION' : 'LIVE'}`);
console.log(`📍 Port: ${PORT}`);
console.log(`📍 Test Phone: 254759294750`);
console.log('=================================');

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    mode: USE_SIMULATION ? 'SIMULATION' : 'LIVE',
    message: 'Backend server is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/verify-products', (req, res) => {
  res.json({ message: 'Products route exists' });
});

// Generate random M-Pesa receipt number
const generateReceipt = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let receipt = 'MPE';
  for (let i = 0; i < 8; i++) {
    receipt += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return receipt;
};

// SIMULATION MODE - STK Push
app.post('/api/mpesa/stkpush', async (req, res) => {
  try {
    const { phoneNumber, amount, accountReference } = req.body;
    
    console.log('\n📱 [SIMULATION] STK Push Request:');
    console.log(`   Phone: ${phoneNumber}`);
    console.log(`   Amount: KSh ${amount}`);
    console.log(`   Reference: ${accountReference}`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Always succeed for 254759294750
    const isSuccess = phoneNumber === '254759294750' ? true : Math.random() < 0.9;
    
    if (isSuccess) {
      const checkoutId = 'ws_CO_' + Date.now() + '_' + phoneNumber;
      const receiptNumber = generateReceipt();
      
      console.log(`✅ [SIMULATION] STK Push Successful`);
      console.log(`   CheckoutID: ${checkoutId}`);
      console.log(`   Receipt: ${receiptNumber}`);
      
      res.json({
        ResponseCode: '0',
        ResponseDescription: 'Success. Request accepted for processing',
        CheckoutRequestID: checkoutId,
        MerchantRequestID: 'MRID-' + Date.now(),
        CustomerMessage: 'Success. Request accepted for processing',
        simulated: true,
        receiptNumber: receiptNumber
      });
    } else {
      console.log(`❌ [SIMULATION] STK Push Failed (Random failure)`);
      
      res.status(400).json({
        ResponseCode: '1',
        ResponseDescription: 'The service request is failed',
        simulated: true
      });
    }
  } catch (error) {
    console.error('Simulation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Query transaction status
app.post('/api/mpesa/query', async (req, res) => {
  try {
    const { checkoutRequestID } = req.body;
    
    console.log(`\n🔍 [SIMULATION] Querying transaction: ${checkoutRequestID}`);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate successful transaction
    res.json({
      ResponseCode: '0',
      ResponseDescription: 'The service request is processed successfully.',
      ResultCode: '0',
      ResultDesc: 'The service request is processed successfully.',
      Amount: '100',
      MpesaReceiptNumber: generateReceipt(),
      TransactionDate: new Date().toISOString(),
      PhoneNumber: checkoutRequestID.split('_')[2] || '254759294750',
      simulated: true
    });
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Simulation endpoint for direct testing
app.post('/api/mpesa/simulate', async (req, res) => {
  try {
    const { phoneNumber, amount, accountReference } = req.body;
    
    console.log('\n🎮 [SIMULATION] Direct simulation:');
    console.log(`   Phone: ${phoneNumber}`);
    console.log(`   Amount: KSh ${amount}`);
    console.log(`   Reference: ${accountReference}`);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    res.json({
      ResponseCode: '0',
      ResponseDescription: 'Success (Direct Simulation)',
      CheckoutRequestID: 'ws_CO_' + Date.now() + '_' + phoneNumber,
      MerchantRequestID: 'MRID-' + Date.now(),
      simulated: true
    });
  } catch (error) {
    console.error('Simulation error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, sortBy, minPrice, maxPrice, limit = 9, offset = 0 } = req.query;
    let queryStr = 'SELECT * FROM products WHERE status = \'active\'';
    let values = [];
    let paramIndex = 1;

    if (category && category !== 'all' && category !== 'sale') {
      queryStr += ` AND LOWER(category) = LOWER($${paramIndex++})`;
      values.push(category);
    }

    if (category === 'sale') {
      queryStr += ' AND on_sale = true';
    }

    if (minPrice) {
      queryStr += ` AND (CASE WHEN on_sale THEN discount_price ELSE price END) >= $${paramIndex++}`;
      values.push(minPrice);
    }

    if (maxPrice) {
      queryStr += ` AND (CASE WHEN on_sale THEN discount_price ELSE price END) <= $${paramIndex++}`;
      values.push(maxPrice);
    }

    // Sort
    if (sortBy === 'price-low') queryStr += ' ORDER BY (CASE WHEN on_sale THEN discount_price ELSE price END) ASC';
    else if (sortBy === 'price-high') queryStr += ' ORDER BY (CASE WHEN on_sale THEN discount_price ELSE price END) DESC';
    else if (sortBy === 'rating') queryStr += ' ORDER BY id DESC'; // Assuming ID for now as we don't have rating in table
    else if (sortBy === 'newest') queryStr += ' ORDER BY created_at DESC';
    else queryStr += ' ORDER BY id ASC';

    // Pagination
    queryStr += ` LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    values.push(parseInt(limit), parseInt(offset));

    const products = await db.query(queryStr, values);
    
    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) FROM products WHERE status = \'active\'';
    let countValues = [];
    if (category && category !== 'all' && category !== 'sale') {
      countQuery += ' AND LOWER(category) = LOWER($1)';
      countValues.push(category);
    } else if (category === 'sale') {
      countQuery += ' AND on_sale = true';
    }
    const totalCount = await db.query(countQuery, countValues);

    res.json({
      products: products.rows,
      total: parseInt(totalCount.rows[0].count)
    });
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// AUTH ENDPOINTS
app.post('/api/auth/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    
    // Check if user exists
    const userCheck = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const query = `
      INSERT INTO users (first_name, last_name, email, password, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, first_name, last_name, email, role
    `;
    const values = [firstName, lastName, email, hashedPassword, role || 'user'];
    const result = await db.query(query, values);
    
    // Generate Token
    const token = jwt.sign(
      { id: result.rows[0].id, role: result.rows[0].role },
      process.env.JWT_SECRET || 'threadlink_secret_key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      user: result.rows[0],
      token
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'threadlink_secret_key',
      { expiresIn: '24h' }
    );

    res.json({
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Admin/Protected route example (Self profile)
app.get('/api/auth/profile', async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: 'No token provided' });

    jwt.verify(token, process.env.JWT_SECRET || 'threadlink_secret_key', async (err, decoded) => {
      if (err) return res.status(403).json({ error: 'Failed to authenticate token' });
      
      const result = await db.query('SELECT id, first_name, last_name, email, role FROM users WHERE id = $1', [decoded.id]);
      if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
      
      res.json(result.rows[0]);
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    console.log('\n📧 [SIMULATION] New Contact Form Submission:');
    console.log(`   Name: ${name}`);
    console.log(`   Email: ${email}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Message: ${message}`);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    res.json({
      success: true,
      message: 'Message received successfully. We will get back to you soon.'
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Mock Data (to be moved to DB later)
const recentReviews = [
  { id: 1, customer: 'Alice M.', rating: 5, comment: 'Excellent quality! The fabric is so soft.', product: 'Premium Cotton T-Shirt', date: '2 hours ago' },
  { id: 2, customer: 'Brian K.', rating: 4, comment: 'Great fit, runs slightly large though.', product: 'Designer Denim Jacket', date: '5 hours ago' },
  { id: 3, customer: 'Cynthia A.', rating: 5, comment: 'Beautiful dress, got so many compliments!', product: 'Summer Dress', date: '1 day ago' },
  { id: 4, customer: 'Daniel O.', rating: 5, comment: 'Perfect for casual wear. Very comfortable.', product: 'Casual Hoodie', date: '2 days ago' },
];

const salesData = [
  { month: 'Jan', sales: 45000, orders: 180 }, { month: 'Feb', sales: 52000, orders: 210 },
  { month: 'Mar', sales: 48000, orders: 195 }, { month: 'Apr', sales: 58000, orders: 235 },
  { month: 'May', sales: 62000, orders: 250 }, { month: 'Jun', sales: 72000, orders: 290 },
  { month: 'Jul', sales: 85000, orders: 340 }, { month: 'Aug', sales: 78000, orders: 315 },
  { month: 'Sep', sales: 82000, orders: 330 }, { month: 'Oct', sales: 90000, orders: 360 },
  { month: 'Nov', sales: 95000, orders: 380 }, { month: 'Dec', sales: 112000, orders: 450 },
];

// Seller Dashboard Endpoints
app.get('/api/seller/dashboard', async (req, res) => {
  try {
    const ordersRes = await db.query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 5');
    // Using mock reviews and sales data for now as they aren't in the DB yet
    res.json({
      orders: ordersRes.rows.map(order => ({
        id: order.id,
        customer: order.customer_name,
        items: order.items_count,
        total: parseFloat(order.total_amount),
        status: order.status,
        payment: order.payment_method,
        date: order.created_at.toISOString().split('T')[0]
      })),
      reviews: recentReviews,
      salesData: salesData
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

app.get('/api/seller/products', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM products ORDER BY created_at DESC');
    const formattedProducts = result.rows.map(p => ({
      ...p,
      price: parseFloat(p.price),
      revenue: parseFloat(p.revenue)
    }));
    res.json(formattedProducts);
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.post('/api/seller/products', async (req, res) => {
  try {
    const { name, category, price, stock, image } = req.body;
    const query = `
      INSERT INTO products (name, category, price, stock, image, status)
      VALUES ($1, $2, $3, $4, $5, 'active')
      RETURNING *
    `;
    const values = [name, category, price, stock, image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'];
    const result = await db.query(query, values);
    const newProduct = {
      ...result.rows[0],
      price: parseFloat(result.rows[0].price),
      revenue: parseFloat(result.rows[0].revenue)
    };
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.put('/api/seller/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, category, price, stock, status, image } = req.body;
    
    const query = `
      UPDATE products 
      SET name = COALESCE($1, name),
          category = COALESCE($2, category),
          price = COALESCE($3, price),
          stock = COALESCE($4, stock),
          status = COALESCE($5, status),
          image = COALESCE($6, image)
      WHERE id = $7
      RETURNING *
    `;
    const values = [name, category, price, stock, status, image, id];
    const result = await db.query(query, values);
    
    if (result.rows.length > 0) {
      const updatedProduct = {
        ...result.rows[0],
        price: parseFloat(result.rows[0].price),
        revenue: parseFloat(result.rows[0].revenue)
      };
      res.json(updatedProduct);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/seller/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await db.query('DELETE FROM products WHERE id = $1', [id]);
    if (result.rowCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

app.post('/api/seller/create-sale', async (req, res) => {
  try {
    const { discountPercentage, category } = req.body;
    let queryStr = '';
    let values = [];

    if (category && category !== 'All Categories') {
      queryStr = `
        UPDATE products 
        SET on_sale = true, 
            discount_price = price * (1 - $1 / 100.0)
        WHERE category = $2
        RETURNING *
      `;
      values = [discountPercentage, category];
    } else {
      queryStr = `
        UPDATE products 
        SET on_sale = true, 
            discount_price = price * (1 - $1 / 100.0)
        RETURNING *
      `;
      values = [discountPercentage];
    }

    const result = await db.query(queryStr, values);
    res.json({ message: `Sale created for ${result.rowCount} products`, products: result.rows });
  } catch (error) {
    console.error('Create sale error:', error);
    res.status(500).json({ error: 'Failed to create sale' });
  }
});

app.post('/api/seller/payouts', async (req, res) => {
  try {
    const { amount, paymentMethod } = req.body;
    // simulating payout processing
    res.json({ 
      success: true, 
      message: `Payout request of KSh ${amount} via ${paymentMethod} received and is being processed.`,
      transactionId: 'PAY-' + Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process payout' });
  }
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Test endpoint working',
    mode: USE_SIMULATION ? 'SIMULATION' : 'LIVE',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Backend server running!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/api/health`);
  console.log(`📍 Test: http://localhost:${PORT}/api/test`);
  console.log(`📍 STK Push: http://localhost:${PORT}/api/mpesa/stkpush (POST)`);
  console.log(`📍 Simulate: http://localhost:${PORT}/api/mpesa/simulate (POST)`);
  console.log(`\n📱 Test Phone: 254759294750 (Always succeeds)`);
  console.log(`💰 Test amounts: Any amount (simulated)\n`);
});
