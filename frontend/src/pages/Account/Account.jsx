import React from 'react';

const Account = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Account Dashboard</h2>
            <p className="text-gray-600">User profile, order history, and settings will be managed here.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;