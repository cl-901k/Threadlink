import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaStore, FaBox, FaShoppingBag, FaStar, FaChartLine, 
  FaMoneyBillWave, FaUsers, FaEye, FaEdit, FaTrash,
  FaPlus, FaFileExport, FaBell, FaCog, FaSearch,
  FaCheck, FaTimes, FaTruck, FaWallet, FaTags,
  FaPercentage, FaCalendarAlt, FaDownload
} from 'react-icons/fa';
import { GiHanger, GiShirt, GiRunningShoe, GiNecklace } from 'react-icons/gi';

const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Mock data for seller dashboard
  const stats = [
    { 
      title: 'Total Revenue', 
      value: 'KSh 245,890', 
      change: '+12.5%', 
      icon: <FaMoneyBillWave className="text-2xl" />,
      color: 'bg-green-100 text-green-600',
      period: 'This Month'
    },
    { 
      title: 'Total Orders', 
      value: '1,245', 
      change: '+8.2%', 
      icon: <FaShoppingBag className="text-2xl" />,
      color: 'bg-blue-100 text-blue-600',
      period: 'This Month'
    },
    { 
      title: 'Products Listed', 
      value: '48', 
      change: '+3', 
      icon: <FaBox className="text-2xl" />,
      color: 'bg-purple-100 text-purple-600',
      period: 'Total'
    },
    { 
      title: 'Store Views', 
      value: '12.5K', 
      change: '+24%', 
      icon: <FaEye className="text-2xl" />,
      color: 'bg-orange-100 text-orange-600',
      period: 'This Month'
    },
    { 
      title: 'Average Rating', 
      value: '4.8 ★', 
      change: '328 reviews', 
      icon: <FaStar className="text-2xl" />,
      color: 'bg-yellow-100 text-yellow-600',
      period: 'Overall'
    },
    { 
      title: 'Conversion Rate', 
      value: '3.2%', 
      change: '+0.5%', 
      icon: <FaChartLine className="text-2xl" />,
      color: 'bg-pink-100 text-pink-600',
      period: 'This Month'
    }
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John M.', items: 3, total: 8497, status: 'paid', payment: 'M-Pesa', date: '2026-02-10' },
    { id: '#ORD-002', customer: 'Sarah W.', items: 2, total: 5998, status: 'shipped', payment: 'Card', date: '2026-02-09' },
    { id: '#ORD-003', customer: 'David K.', items: 1, total: 2499, status: 'processing', payment: 'M-Pesa', date: '2026-02-08' },
    { id: '#ORD-004', customer: 'Mary N.', items: 4, total: 12498, status: 'delivered', payment: 'Card', date: '2026-02-07' },
    { id: '#ORD-005', customer: 'Peter O.', items: 2, total: 8498, status: 'paid', payment: 'M-Pesa', date: '2026-02-06' },
  ];

  const products = [
    { 
      id: 1, 
      name: 'Premium Cotton T-Shirt', 
      category: 'Men',
      price: 2499, 
      stock: 45, 
      sold: 128,
      views: 2345,
      revenue: 319872,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      status: 'active'
    },
    { 
      id: 2, 
      name: 'Designer Denim Jacket', 
      category: 'Men',
      price: 5999, 
      stock: 12, 
      sold: 89,
      views: 1876,
      revenue: 534911,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
      status: 'active'
    },
    { 
      id: 3, 
      name: 'Summer Dress', 
      category: 'Women',
      price: 3499, 
      stock: 28, 
      sold: 156,
      views: 3210,
      revenue: 545844,
      image: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43',
      status: 'active'
    },
    { 
      id: 4, 
      name: 'Casual Hoodie', 
      category: 'Unisex',
      price: 4499, 
      stock: 0, 
      sold: 67,
      views: 1543,
      revenue: 301433,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
      status: 'out_of_stock'
    },
    { 
      id: 5, 
      name: 'Leather Sandals', 
      category: 'Women',
      price: 2899, 
      stock: 34, 
      sold: 92,
      views: 1876,
      revenue: 266708,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2',
      status: 'active'
    },
    { 
      id: 6, 
      name: 'African Print Shirt', 
      category: 'Men',
      price: 3999, 
      stock: 18, 
      sold: 76,
      views: 2098,
      revenue: 303924,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
      status: 'active'
    }
  ];

  const recentReviews = [
    { id: 1, customer: 'Alice M.', rating: 5, comment: 'Excellent quality! The fabric is so soft.', product: 'Premium Cotton T-Shirt', date: '2 hours ago' },
    { id: 2, customer: 'Brian K.', rating: 4, comment: 'Great fit, runs slightly large though.', product: 'Designer Denim Jacket', date: '5 hours ago' },
    { id: 3, customer: 'Cynthia A.', rating: 5, comment: 'Beautiful dress, got so many compliments!', product: 'Summer Dress', date: '1 day ago' },
    { id: 4, customer: 'Daniel O.', rating: 5, comment: 'Perfect for casual wear. Very comfortable.', product: 'Casual Hoodie', date: '2 days ago' },
  ];

  const salesData = [
    { month: 'Jan', sales: 45000, orders: 180 },
    { month: 'Feb', sales: 52000, orders: 210 },
    { month: 'Mar', sales: 48000, orders: 195 },
    { month: 'Apr', sales: 58000, orders: 235 },
    { month: 'May', sales: 62000, orders: 250 },
    { month: 'Jun', sales: 72000, orders: 290 },
    { month: 'Jul', sales: 85000, orders: 340 },
    { month: 'Aug', sales: 78000, orders: 315 },
    { month: 'Sep', sales: 82000, orders: 330 },
    { month: 'Oct', sales: 90000, orders: 360 },
    { month: 'Nov', sales: 95000, orders: 380 },
    { month: 'Dec', sales: 112000, orders: 450 },
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <FaChartLine /> },
    { id: 'products', name: 'Products', icon: <FaBox /> },
    { id: 'orders', name: 'Orders', icon: <FaShoppingBag /> },
    { id: 'reviews', name: 'Reviews', icon: <FaStar /> },
    { id: 'analytics', name: 'Analytics', icon: <FaChartLine /> },
    { id: 'settings', name: 'Settings', icon: <FaCog /> },
  ];

  const getStatusColor = (status) => {
    const colors = {
      'paid': 'bg-green-100 text-green-700',
      'processing': 'bg-yellow-100 text-yellow-700',
      'shipped': 'bg-blue-100 text-blue-700',
      'delivered': 'bg-purple-100 text-purple-700',
      'cancelled': 'bg-red-100 text-red-700',
      'active': 'bg-green-100 text-green-700',
      'out_of_stock': 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <FaStore className="text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Seller Dashboard</h1>
                <p className="text-blue-100 text-sm">FashionHub Store · Premium Seller</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors relative">
                <FaBell className="text-xl" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors">
                <FaCog className="text-xl" />
              </button>
              <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-2">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e" 
                  alt="Store"
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <div className="text-sm">
                  <div className="font-semibold">FashionHub</div>
                  <div className="text-blue-200 text-xs">KSh 245.8K</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600'
                    : 'text-blue-100 hover:bg-white/20'
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                    {stat.icon}
                  </div>
                  <p className="text-gray-500 text-xs">{stat.title}</p>
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs mt-1">
                    <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-500'}>
                      {stat.change}
                    </span>
                    <span className="text-gray-400 ml-1">{stat.period}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button 
                onClick={() => setShowAddProduct(true)}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105"
              >
                <FaPlus className="text-2xl mb-2" />
                <span className="font-semibold">Add Product</span>
              </button>
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105">
                <FaTags className="text-2xl mb-2" />
                <span className="font-semibold">Create Sale</span>
              </button>
              <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105">
                <FaFileExport className="text-2xl mb-2" />
                <span className="font-semibold">Export Data</span>
              </button>
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105">
                <FaWallet className="text-2xl mb-2" />
                <span className="font-semibold">Payouts</span>
              </button>
            </div>

            {/* Charts and Tables */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Sales Chart */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Sales Performance</h2>
                  <select className="text-sm border rounded-lg px-3 py-2">
                    <option>Last 12 months</option>
                    <option>Last 30 days</option>
                    <option>Last 7 days</option>
                  </select>
                </div>
                <div className="h-48 flex items-end gap-1">
                  {salesData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center group">
                      <div className="relative w-full">
                        <div 
                          className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t cursor-pointer group-hover:from-blue-600 group-hover:to-purple-600 transition-all"
                          style={{ height: `${(data.sales / 120000) * 150}px` }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            KSh {data.sales.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-600 mt-2">{data.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Reviews */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Recent Reviews</h2>
                  <span className="text-yellow-400 text-sm font-bold">★ 4.8</span>
                </div>
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {recentReviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-gray-900">{review.customer}</span>
                        <span className="text-yellow-400 text-sm">
                          {'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-1">{review.comment}</p>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>{review.product}</span>
                        <span>{review.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                  <Link to="/seller/orders" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                    View All <span>→</span>
                  </Link>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Order ID</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Customer</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Items</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Total</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Payment</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Date</th>
                      <th className="text-left py-3 px-6 text-sm font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-6 font-medium text-sm">{order.id}</td>
                        <td className="py-3 px-6 text-sm">{order.customer}</td>
                        <td className="py-3 px-6 text-sm">{order.items}</td>
                        <td className="py-3 px-6 text-sm font-medium">KSh {order.total.toLocaleString()}</td>
                        <td className="py-3 px-6">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-3 px-6 text-sm">{order.payment}</td>
                        <td className="py-3 px-6 text-sm text-gray-600">{order.date}</td>
                        <td className="py-3 px-6">
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Top Selling Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.slice(0, 3).map((product) => (
                  <div key={product.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div>
                      <h3 className="font-medium text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">Sold: {product.sold} units</p>
                      <p className="text-sm font-bold text-blue-600">KSh {product.revenue.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Product Management</h2>
              <button 
                onClick={() => setShowAddProduct(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg"
              >
                <FaPlus /> Add New Product
              </button>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                </div>
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Categories</option>
                  <option>Men</option>
                  <option>Women</option>
                  <option>Unisex</option>
                  <option>Accessories</option>
                </select>
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Out of Stock</option>
                  <option>Draft</option>
                </select>
                <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                  <FaFileExport /> Export
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-bold ${getStatusColor(product.status)}`}>
                      {product.status === 'active' ? 'Active' : 'Out of Stock'}
                    </div>
                    {product.stock < 10 && product.stock > 0 && (
                      <div className="absolute top-3 left-3 px-2 py-1 bg-yellow-500 text-white rounded-lg text-xs font-bold">
                        Low Stock
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-xs text-gray-500">{product.category}</span>
                        <h3 className="font-bold text-gray-900">{product.name}</h3>
                      </div>
                      <span className="font-bold text-blue-600">KSh {product.price}</span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 my-4 text-sm">
                      <div className="text-center">
                        <div className="font-bold text-gray-900">{product.stock}</div>
                        <div className="text-gray-500 text-xs">Stock</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-900">{product.sold}</div>
                        <div className="text-gray-500 text-xs">Sold</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-900">{product.views}</div>
                        <div className="text-gray-500 text-xs">Views</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-1 text-sm">
                        <FaEdit /> Edit
                      </button>
                      <button className="flex-1 border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1 text-sm">
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Order Management</h2>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Search orders..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                  </div>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option>All Orders</option>
                    <option>Paid</option>
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Last 30 days</option>
                    <option>Last 7 days</option>
                    <option>This month</option>
                    <option>Custom</option>
                  </select>
                </div>
              </div>

              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-6">Order ID</th>
                    <th className="text-left py-3 px-6">Customer</th>
                    <th className="text-left py-3 px-6">Items</th>
                    <th className="text-left py-3 px-6">Total</th>
                    <th className="text-left py-3 px-6">Status</th>
                    <th className="text-left py-3 px-6">Payment</th>
                    <th className="text-left py-3 px-6">Date</th>
                    <th className="text-left py-3 px-6">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-6 font-medium">{order.id}</td>
                      <td className="py-3 px-6">{order.customer}</td>
                      <td className="py-3 px-6">{order.items}</td>
                      <td className="py-3 px-6">KSh {order.total}</td>
                      <td className="py-3 px-6">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-6">{order.payment}</td>
                      <td className="py-3 px-6">{order.date}</td>
                      <td className="py-3 px-6">
                        <button className="text-blue-600 hover:text-blue-800 mr-2">View</button>
                        <button className="text-green-600 hover:text-green-800">Update</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="p-6 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">Showing 1-5 of 124 orders</p>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">Previous</button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
                    <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">2</button>
                    <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">3</button>
                    <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">Next</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Add New Product</h3>
                <button 
                  onClick={() => setShowAddProduct(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes size={24} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Premium Cotton T-Shirt"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Men</option>
                      <option>Women</option>
                      <option>Unisex</option>
                      <option>Accessories</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price (KSh)
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="2499"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SKU
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="T-SHIRT-001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe your product..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Images
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <FaPlus className="mx-auto text-gray-400 text-3xl mb-2" />
                    <p className="text-gray-600">Drag and drop images here, or click to select</p>
                    <p className="text-sm text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>

                <div className="flex gap-4 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Add Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
