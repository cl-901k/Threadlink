import React from 'react';

const SellerDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Seller Dashboard</h1>
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Seller Management</h2>
            <p className="text-gray-600">Inventory management, analytics, and sales tracking for local sellers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;