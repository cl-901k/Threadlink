import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">About ThreadLink</h1>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-lg mb-6">
              ThreadLink is Kenya's first intelligent fashion e-commerce platform, combining 
              AI-powered recommendations with local market integration. We're bridging the gap 
              between general e-commerce platforms and intelligent fashion retail.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 For Shoppers</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>• AI-powered personalized recommendations</li>
                  <li>• Smart review sentiment analysis</li>
                  <li>• Size and fit guidance</li>
                  <li>• Secure M-Pesa payments</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">👔 For Sellers</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>• Powerful analytics dashboard</li>
                  <li>• Inventory management tools</li>
                  <li>• Customer insights</li>
                  <li>• Local market support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;