import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaPrint, FaHome, FaStore, FaDownload } from 'react-icons/fa';

const OrderConfirmation = () => {
  const location = useLocation();
  const { orderId, amount, phone, method } = location.state || {};

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 print:bg-white print:py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Print Button - Hidden when printing */}
        <div className="text-right mb-4 print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
          >
            <FaPrint /> Print Receipt
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 print:shadow-none print:border print:border-gray-200">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 print:bg-gray-100">
            <FaCheckCircle className="text-5xl text-green-600 print:text-gray-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center print:text-2xl">
            Payment Successful!
          </h1>
          <p className="text-gray-600 mb-8 text-center print:text-sm">
            Thank you for your purchase. Your order has been confirmed.
          </p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left print:bg-white print:border print:border-gray-200">
            <h2 className="font-bold text-gray-900 mb-4">Order Details</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Order Number:</span>
                <span className="font-medium text-gray-900">
                  {orderId || 'ORD-' + Date.now().toString().slice(-8)}
                </span>
              </div>
              
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-bold text-green-600">
                  KSh {amount?.toLocaleString() || '12,498'}
                </span>
              </div>
              
              {phone && (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-600">M-Pesa Number:</span>
                  <span className="font-medium text-gray-900">{phone}</span>
                </div>
              )}
              
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-medium text-gray-900">
                  {method === 'mpesa' ? 'M-Pesa' : method === 'card' ? 'Credit Card' : 'M-Pesa'}
                </span>
              </div>
              
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-600">Date:</span>
                <span className="font-medium text-gray-900">
                  {new Date().toLocaleDateString('en-KE', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Confirmed
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-blue-50 rounded-2xl p-6 mb-8 text-left print:bg-white print:border print:border-gray-200">
            <h3 className="font-bold text-gray-900 mb-2">🚚 Delivery Information</h3>
            <p className="text-gray-600 text-sm mb-2">
              Your order will be delivered within 2-3 business days.
            </p>
            <p className="text-gray-600 text-sm">
              You'll receive SMS updates on your order status.
            </p>
            <div className="mt-4 pt-4 border-t border-blue-200">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Delivery Address:</span><br />
                {location.state?.address || 'Your provided address'}
              </p>
            </div>
          </div>

          {/* What's Next */}
          <div className="mb-8 p-4 bg-gray-50 rounded-xl print:hidden">
            <h3 className="font-bold text-gray-900 mb-2">📋 What's Next?</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• You'll receive an SMS confirmation shortly</li>
              <li>• We'll notify you when your order is ready for delivery</li>
              <li>• Track your order in your account dashboard</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center print:hidden">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              <FaHome /> Continue Shopping
            </Link>
            <Link
              to="/account/orders"
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
            >
              <FaStore /> View My Orders
            </Link>
            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
            >
              <FaPrint /> Print Receipt
            </button>
          </div>

          {/* Print-only section */}
          <div className="hidden print:block mt-8 text-sm text-gray-500 text-center">
            <p>This is your official payment receipt. Please keep for your records.</p>
            <p className="mt-1">Thank you for shopping with ThreadLink!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;