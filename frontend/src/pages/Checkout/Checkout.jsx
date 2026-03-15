import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMobile, FaCreditCard, FaLock, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import { initiateSTKPush, validatePhoneNumber, formatPhoneNumber } from '../../services/darajaApi';
import toast, { Toaster } from 'react-hot-toast';
import { useCart } from '../../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [loading, setLoading] = useState(false);
  const [paymentStep, setPaymentStep] = useState('idle'); // idle, initiating, waiting, confirmed, failed
  const [checkoutRequestId, setCheckoutRequestId] = useState('');
  const [formData, setFormData] = useState({
    // M-Pesa fields
    phoneNumber: '',
    // Card fields
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    // Shipping fields
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const deliveryFee = cartTotal > 2500 ? 0 : 300;
  const totalAmount = cartTotal + deliveryFee;

  // Redirect to cart if empty
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some items before checking out.</p>
        <Link to="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700">
          Go to Shop
        </Link>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Only allow digits
    if (value === '' || /^\d+$/.test(value)) {
      setFormData(prev => ({
        ...prev,
        phoneNumber: value
      }));
    }
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    // Add space every 4 digits
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setFormData(prev => ({
      ...prev,
      cardNumber: value
    }));
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0,2) + '/' + value.slice(2,4);
    }
    setFormData(prev => ({
      ...prev,
      expiryDate: value
    }));
  };

  // Poll for transaction status
  const pollTransactionStatus = async (checkoutRequestID, accountRef) => {
    try {
      // In production, you would have a backend endpoint that queries Daraja
      // For now, we'll simulate polling with a timeout
      const maxAttempts = 15; // 15 attempts * 4 seconds = 60 seconds
      let attempts = 0;
      
      const statusInterval = setInterval(async () => {
        attempts++;
        
        // In production, you would call your backend to check status
        // const status = await checkPaymentStatus(checkoutRequestID);
        
        // For demo, we'll simulate success after 8 seconds
        if (attempts === 8) {
          clearInterval(statusInterval);
          setPaymentStep('confirmed');
          toast.success('Payment confirmed! Redirecting...', {
            id: 'payment-status',
            duration: 2000
          });
          
          setTimeout(() => {
            clearCart();
            navigate('/order-confirmation', { 
              state: { 
                orderId: accountRef,
                amount: totalAmount,
                phone: formatPhoneNumber(formData.phoneNumber),
                method: 'mpesa',
                receipt: 'MPE' + Math.random().toString(36).substring(7).toUpperCase(),
                address: formData.address,
                fullName: formData.fullName
              }
            });
          }, 2000);
        }
        
        if (attempts >= maxAttempts) {
          clearInterval(statusInterval);
          setPaymentStep('failed');
          setLoading(false);
          toast.error('Payment timeout. Please check your M-Pesa messages.', {
            id: 'payment-status'
          });
        }
      }, 4000);
      
      return statusInterval;
    } catch (error) {
      console.error('Polling error:', error);
      setPaymentStep('failed');
      setLoading(false);
    }
  };

  const handleMpesaPayment = async (e) => {
    e.preventDefault();
    
    // Validate phone number
    if (!validatePhoneNumber(formData.phoneNumber)) {
      toast.error('Please enter a valid Kenyan phone number (e.g., 0712345678 or 254712345678)');
      return;
    }

    // Validate shipping info
    if (!formData.fullName || !formData.email || !formData.address || !formData.city) {
      toast.error('Please fill in all shipping information');
      return;
    }

    setLoading(true);
    setPaymentStep('initiating');
    
    try {
      const formattedPhone = formatPhoneNumber(formData.phoneNumber);
      const accountRef = 'ORDER-' + Date.now().toString().slice(-8);
      
      toast.loading('Initiating M-Pesa payment...', { id: 'mpesa' });
      
      // Call real Daraja API
      const result = await initiateSTKPush(
        formattedPhone,
        totalAmount,
        accountRef
      );

      console.log('STK Push Response:', result);

      // Check if STK push was successful
      if (result.ResponseCode === '0') {
        setCheckoutRequestId(result.CheckoutRequestID);
        setPaymentStep('waiting');
        
        toast.success(
          <div>
            <strong>STK Push Sent!</strong>
            <p className="text-sm mt-1">Please check your phone and enter PIN to complete payment.</p>
          </div>,
          { 
            id: 'mpesa',
            duration: 8000,
            icon: '📱'
          }
        );

        // Start polling for transaction status
        await pollTransactionStatus(result.CheckoutRequestID, accountRef);
        
      } else {
        setPaymentStep('failed');
        toast.error(`Payment failed: ${result.ResponseDescription || 'Please try again'}`, {
          id: 'mpesa'
        });
        setLoading(false);
      }
    } catch (error) {
      console.error('M-Pesa Error:', error);
      setPaymentStep('failed');
      toast.error(
        error.response?.data?.errorMessage || 
        'Payment failed. Please check your connection and try again.',
        { id: 'mpesa' }
      );
      setLoading(false);
    }
  };

  const handleCardPayment = async (e) => {
    e.preventDefault();
    
    // Validate card info
    if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
      toast.error('Please fill in all card details');
      return;
    }

    // Validate shipping info
    if (!formData.fullName || !formData.email || !formData.address || !formData.city) {
      toast.error('Please fill in all shipping information');
      return;
    }

    setLoading(true);
    setPaymentStep('initiating');
    
    // Simulate card payment processing
    toast.loading('Processing card payment...', { id: 'card' });
    
    setTimeout(() => {
      setPaymentStep('confirmed');
      toast.success('Payment successful!', { id: 'card' });
      
      setTimeout(() => {
        clearCart();
        navigate('/order-confirmation', { 
          state: { 
            orderId: 'CARD-' + Date.now().toString().slice(-8),
            amount: totalAmount,
            method: 'card',
            address: formData.address,
            fullName: formData.fullName
          }
        });
      }, 2000);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Toaster position="top-center" reverseOrder={false} />
      
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link to="/cart" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
          <FaArrowLeft /> Back to Cart
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Shipping Information</h2>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="123 Main St"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Nairobi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="00100"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
              
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod('mpesa')}
                  className={`flex-1 flex items-center justify-center gap-3 p-4 border-2 rounded-xl font-medium transition-all ${
                    paymentMethod === 'mpesa'
                      ? 'border-green-600 bg-green-50 text-green-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FaMobile className="text-2xl" />
                  <span>M-Pesa</span>
                </button>
                
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`flex-1 flex items-center justify-center gap-3 p-4 border-2 rounded-xl font-medium transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FaCreditCard className="text-2xl" />
                  <span>Card</span>
                </button>
              </div>

              {/* M-Pesa Form */}
              {paymentMethod === 'mpesa' && (
                <form onSubmit={handleMpesaPayment} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      M-Pesa Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handlePhoneChange}
                        placeholder="0712345678 or 254712345678"
                        required
                        disabled={loading}
                        className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                      <span className="absolute left-4 top-3 text-gray-400">📱</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      You'll receive an STK push prompt on your phone to complete payment
                    </p>
                  </div>

                  {/* Payment Status Indicator */}
                  {paymentStep === 'waiting' && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-4 h-4 bg-green-600 rounded-full animate-ping opacity-75"></div>
                          <div className="w-4 h-4 bg-green-600 rounded-full absolute top-0 left-0"></div>
                        </div>
                        <div>
                          <p className="font-medium text-green-800">Waiting for M-Pesa confirmation</p>
                          <p className="text-sm text-green-600">Please check your phone and enter PIN</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentStep === 'confirmed' && (
                    <div className="mt-4 p-4 bg-green-100 rounded-lg border border-green-300">
                      <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-600 text-xl" />
                        <div>
                          <p className="font-medium text-green-800">Payment Confirmed!</p>
                          <p className="text-sm text-green-600">Redirecting to confirmation page...</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentStep === 'failed' && (
                    <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-red-700">Payment failed. Please try again.</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        {paymentStep === 'initiating' ? 'Initiating...' : 'Processing...'}
                      </>
                    ) : (
                      <>
                        <FaMobile /> Pay KSh {totalAmount.toLocaleString()} with M-Pesa
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Card Payment Form */}
              {paymentMethod === 'card' && (
                <form onSubmit={handleCardPayment} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="JOHN DOE"
                      required
                      disabled={loading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleExpiryChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                        disabled={loading}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV *
                      </label>
                      <input
                        type="password"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength="4"
                        required
                        disabled={loading}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaLock className="text-green-600" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <FaCreditCard /> Pay KSh {totalAmount.toLocaleString()} with Card
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {/* Cart Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                        KSh {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-3 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-xl text-blue-600">KSh {totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-medium text-gray-900 mb-4">We Accept:</h3>
                <div className="flex gap-3">
                  <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-sm">
                    M-Pesa
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold text-sm">
                    Visa
                  </div>
                  <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg font-bold text-sm">
                    Mastercard
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <FaLock className="text-green-600" />
                  <span className="font-medium">Secure Checkout</span>
                </div>
                <p className="text-sm text-gray-600">
                  Your payment information is encrypted and secure. We never store your full card details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;