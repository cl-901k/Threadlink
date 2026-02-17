import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShieldAlt, FaTruck } from 'react-icons/fa';
import { GiEmptyHourglass } from 'react-icons/gi';
// Fix: M-Pesa icon - using FaMoneyBill or create a custom one
import { FaMoneyBillWave } from 'react-icons/fa';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Cotton T-Shirt',
      size: 'M',
      color: 'Black',
      price: 2499,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      brand: 'ThreadLink Essentials',
      inStock: true
    },
    {
      id: 2,
      name: 'Designer Denim Jacket',
      size: 'L',
      color: 'Blue',
      price: 5999,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      brand: 'Urban Style',
      inStock: true
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState('mpesa');

  // Calculate cart totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 2500 ? 0 : 300;
  const discount = promoDiscount > 0 ? (subtotal * promoDiscount) / 100 : 0;
  const total = subtotal + shipping - discount;

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  // Apply promo code
  const applyPromoCode = () => {
    setPromoError('');
    
    // Mock promo codes
    if (promoCode.toUpperCase() === 'SAVE10') {
      setPromoDiscount(10);
    } else if (promoCode.toUpperCase() === 'SAVE20') {
      setPromoDiscount(20);
    } else if (promoCode.toUpperCase() === 'FREESHIP') {
      setPromoDiscount(0);
      // Handle free shipping separately
    } else {
      setPromoError('Invalid promo code');
      setPromoDiscount(0);
    }
  };

  // Handle M-Pesa checkout
  const handleMpesaCheckout = () => {
    alert('M-Pesa STK Push sent to your phone. Please enter your PIN to complete payment.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <GiEmptyHourglass className="text-6xl text-gray-400 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Looks like you haven't added any items to your cart yet. Start shopping to discover amazing fashion!
          </p>
          <Link
            to="/shop"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header with progress */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shopping Cart</h1>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-blue-600 font-semibold">Cart</span>
            <span className="text-gray-400">→</span>
            <span className="text-gray-600">Checkout</span>
            <span className="text-gray-400">→</span>
            <span className="text-gray-600">Payment</span>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {cartItems.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`border-b border-gray-200 last:border-0 ${
                    !item.inStock ? 'opacity-50' : ''
                  }`}
                >
                  <div className="p-6">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="w-32 h-32 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-grow">
                        <div className="flex justify-between">
                          <div>
                            <span className="text-sm text-blue-600 font-medium">
                              {item.brand}
                            </span>
                            <h3 className="text-lg font-semibold text-gray-900 mt-1">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-4 mt-2 text-gray-600">
                              <span>Size: {item.size}</span>
                              <span>Color: {item.color}</span>
                              {!item.inStock && (
                                <span className="text-red-600 text-sm">Out of Stock</span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">
                              KSh {(item.price * item.quantity).toLocaleString()}
                            </div>
                            <div className="text-gray-500">
                              KSh {item.price.toLocaleString()} each
                            </div>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex justify-between items-center mt-6">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center border rounded-lg">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-3 py-2 hover:bg-gray-100 transition"
                                disabled={!item.inStock}
                              >
                                <FaMinus className="text-gray-600" />
                              </button>
                              <span className="px-4 py-2 font-medium w-12 text-center">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-3 py-2 hover:bg-gray-100 transition"
                                disabled={!item.inStock}
                              >
                                <FaPlus className="text-gray-600" />
                              </button>
                            </div>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-800 flex items-center gap-2 transition"
                            >
                              <FaTrash /> Remove
                            </button>
                          </div>
                          <button className="text-blue-600 hover:text-blue-800 font-medium transition">
                            Move to Wishlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-6 flex justify-between items-center">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition"
              >
                <FaArrowLeft /> Continue Shopping
              </Link>
              
              {/* Free shipping progress */}
              {subtotal < 2500 && (
                <div className="text-sm text-gray-600">
                  Add KSh {(2500 - subtotal).toLocaleString()} more for FREE shipping
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium">KSh {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                    {shipping === 0 ? 'FREE' : `KSh ${shipping.toLocaleString()}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({promoDiscount}%)</span>
                    <span>-KSh {discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>KSh {total.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Includes VAT and all applicable duties
                </p>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-grow px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={applyPromoCode}
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-sm text-red-600 mt-2">{promoError}</p>
                )}
                <div className="text-xs text-gray-500 mt-2">
                  Try: SAVE10, SAVE20, FREESHIP
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Payment Method
                </label>
                <div className="space-y-3">
                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition ${
                    selectedPayment === 'mpesa' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="mpesa"
                      checked={selectedPayment === 'mpesa'}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="mr-3"
                    />
                    <FaMoneyBillWave className="text-2xl text-green-600 mr-2" />
                    <div>
                      <span className="font-medium">M-Pesa</span>
                      <p className="text-xs text-gray-500">Pay via M-Pesa STK Push</p>
                    </div>
                  </label>

                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition ${
                    selectedPayment === 'card' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={selectedPayment === 'card'}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex items-center">
                      <div className="flex gap-1 mr-2">
                        <span className="text-blue-600 font-bold">VISA</span>
                        <span className="text-yellow-600 font-bold">MC</span>
                      </div>
                      <div>
                        <span className="font-medium">Card Payment</span>
                        <p className="text-xs text-gray-500">Credit/Debit Card</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Checkout Button */}
              {selectedPayment === 'mpesa' ? (
                <button
                  onClick={handleMpesaCheckout}
                  className="block w-full bg-green-600 text-white text-center py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition mb-4"
                >
                  Pay with M-Pesa
                </button>
              ) : (
                <Link
                  to="/checkout"
                  className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition mb-4"
                >
                  Proceed to Checkout
                </Link>
              )}

              {/* Payment Methods Icons */}
              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-600 mb-3">We Accept:</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="bg-green-100 text-green-800 px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1">
                    <FaMoneyBillWave className="text-lg" /> M-Pesa
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-lg text-sm font-bold">
                    Visa
                  </div>
                  <div className="bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-lg text-sm font-bold">
                    Mastercard
                  </div>
                </div>
              </div>

              {/* Security & Delivery Info */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaShieldAlt className="text-green-600" />
                  <div>
                    <span className="font-medium block">Secure Payment</span>
                    <span className="text-sm text-gray-600">Your data is encrypted</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <FaTruck className="text-blue-600" />
                  <div>
                    <span className="font-medium block">Free Shipping</span>
                    <span className="text-sm text-gray-600">On orders over KSh 2,500</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;