import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaChartLine, FaDownload, FaCalendarAlt,
  FaUsers, FaShoppingBag, FaEye, FaStar, FaBox,
  FaTruck, FaMoneyBillWave, FaPercentage
} from 'react-icons/fa';

const Analytics = () => {
  const [period, setPeriod] = useState('month');

  const stats = [
    { title: 'Revenue', value: 'KSh 245,890', change: '+12.5%', icon: <FaMoneyBillWave />, color: 'bg-green-500' },
    { title: 'Orders', value: '1,245', change: '+8.2%', icon: <FaShoppingBag />, color: 'bg-blue-500' },
    { title: 'Customers', value: '892', change: '+15.3%', icon: <FaUsers />, color: 'bg-purple-500' },
    { title: 'Conversion', value: '3.2%', change: '+0.5%', icon: <FaPercentage />, color: 'bg-pink-500' },
  ];

  const salesData = [
    { day: 'Mon', sales: 8500, orders: 34 },
    { day: 'Tue', sales: 9200, orders: 38 },
    { day: 'Wed', sales: 7800, orders: 31 },
    { day: 'Thu', sales: 10500, orders: 42 },
    { day: 'Fri', sales: 12300, orders: 49 },
    { day: 'Sat', sales: 15600, orders: 62 },
    { day: 'Sun', sales: 9800, orders: 39 },
  ];

  const topProducts = [
    { name: 'Premium Cotton T-Shirt', sales: 128, revenue: 319872, growth: '+15%' },
    { name: 'Summer Dress', sales: 98, revenue: 342902, growth: '+22%' },
    { name: 'Designer Denim Jacket', sales: 67, revenue: 401933, growth: '+8%' },
    { name: 'Leather Sandals', sales: 54, revenue: 156546, growth: '+31%' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link 
              to="/seller" 
              className="w-10 h-10 bg-white rounded-lg shadow flex items-center justify-center hover:bg-gray-50"
            >
              <FaArrowLeft className="text-gray-600" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <select 
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
              <option value="quarter">Last 90 days</option>
              <option value="year">This year</option>
            </select>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <FaDownload /> Export Report
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Sales Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Daily Sales</h2>
          <div className="h-64 flex items-end justify-between">
            {salesData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center group">
                <div className="relative w-full px-1">
                  <div 
                    className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg cursor-pointer group-hover:from-blue-600 group-hover:to-blue-500 transition-all"
                    style={{ height: `${(data.sales / 16000) * 180}px` }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                      KSh {data.sales.toLocaleString()}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-600 mt-2">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Top Products */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top Products</h2>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600">Sold: {product.sales} units</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">KSh {product.revenue.toLocaleString()}</p>
                    <p className="text-sm text-green-600">{product.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Insights */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Insights</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">New Customers</span>
                  <span className="font-bold">245</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Returning</span>
                  <span className="font-bold">647</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-gray-600 mb-2">Average Order Value</p>
                <p className="text-2xl font-bold text-gray-900">KSh 3,247</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
