const express = require('express');
const cors = require('cors');
require('dotenv').config();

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
