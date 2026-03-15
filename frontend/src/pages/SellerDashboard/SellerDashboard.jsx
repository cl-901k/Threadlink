import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import { 
  FaStore, FaBox, FaShoppingBag, FaStar, FaChartLine, 
  FaMoneyBillWave, FaUsers, FaEye, FaEdit, FaTrash,
  FaPlus, FaFileExport, FaBell, FaCog, FaSearch,
  FaCheck, FaTimes, FaTruck, FaWallet, FaTags,
  FaPercentage, FaCalendarAlt, FaDownload
} from 'react-icons/fa';
import { GiHanger, GiShirt, GiRunningShoe, GiNecklace } from 'react-icons/gi';

const SellerDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!loading && (!user || user.role !== 'seller')) {
      navigate('/register?type=seller');
    }
  }, [user, loading, navigate]);

  if (loading || !user || user.role !== 'seller') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showEditProduct, setShowEditProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Men', price: '', stock: '', sku: '', description: '' });
  
  // New action states
  const [showCreateSale, setShowCreateSale] = useState(false);
  const [showPayouts, setShowPayouts] = useState(false);
  const [saleData, setSaleData] = useState({ discountPercentage: 10, category: 'All Categories' });
  const [payoutData, setPayoutData] = useState({ amount: '', paymentMethod: 'M-Pesa' });
  
  // Header action states
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const [productSearchTerm, setProductSearchTerm] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All Categories');
  const [productStatusFilter, setProductStatusFilter] = useState('All Status');
  const [orderSearchTerm, setOrderSearchTerm] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All Orders');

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

  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [salesData, setSalesData] = useState([]);
  
  // Dashboard Metrics
  const [metrics, setMetrics] = useState({
    totalRevenue: 'KSh 0',
    totalOrders: '0',
    conversionRate: '0%'
  });

  const fetchDashboardData = async () => {
    try {
      const [dashboardRes, productsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/seller/dashboard'),
        axios.get('http://localhost:5000/api/seller/products')
      ]);
      
      const dashboardData = dashboardRes.data;
      setRecentOrders(dashboardData.orders);
      setRecentReviews(dashboardData.reviews);
      setSalesData(dashboardData.salesData);
      setProducts(productsRes.data);
      
      // Calculate derived metrics
      const revenue = dashboardData.orders.reduce((sum, order) => sum + order.total, 0);
      setMetrics({
        totalRevenue: `KSh ${revenue.toLocaleString()}`,
        totalOrders: dashboardData.orders.length.toString(),
        conversionRate: '3.2%' // Static mock for now
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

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

  const handleExportData = () => {
    try {
      // 1. Prepare products data for CSV
      if (products.length === 0) {
        toast.error("No product data to export");
        return;
      }

      const headers = ['ID', 'Name', 'Category', 'Price', 'Stock', 'Sold', 'Revenue', 'Status'];
      const rows = products.map(p => [
        p.id, 
        `"${p.name}"`, 
        p.category, 
        p.price, 
        p.stock, 
        p.sold, 
        p.revenue, 
        p.status
      ]);

      const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
      
      // 2. Create download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `ThreadLink_Products_Export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success("Data exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export data");
    }
  };

  const handleCreateSale = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/seller/create-sale', saleData);
      toast.success(response.data.message);
      setShowCreateSale(false);
      fetchDashboardData(); // Refresh data to show updated prices
    } catch (error) {
      toast.error("Failed to create sale");
    }
  };

  const handlePayoutRequest = async (e) => {
    e.preventDefault();
    if (!payoutData.amount || parseFloat(payoutData.amount) <= 0) {
        toast.error("Please enter a valid amount");
        return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/seller/payouts', payoutData);
      toast.success(response.data.message);
      setShowPayouts(false);
      setPayoutData({ amount: '', paymentMethod: 'M-Pesa' });
    } catch (error) {
      toast.error("Failed to process payout");
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/seller/products', newProduct);
      setProducts([response.data, ...products]);
      setShowAddProduct(false);
      setNewProduct({ name: '', category: 'Men', price: '', stock: '', sku: '', description: '' });
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleDeleteProduct = async (id) => {
    if(window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:5000/api/seller/products/${id}`);
        setProducts(products.filter(p => p.id !== id));
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/api/seller/products/${editingProduct.id}`, editingProduct);
      setProducts(products.map(p => p.id === editingProduct.id ? response.data : p));
      setShowEditProduct(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const filteredProducts = products.filter(product => {
    if (productSearchTerm && !product.name.toLowerCase().includes(productSearchTerm.toLowerCase())) return false;
    if (productCategoryFilter !== 'All Categories' && product.category !== productCategoryFilter) return false;
    if (productStatusFilter !== 'All Status') {
      const matchStatus = productStatusFilter === 'Active' ? 'active' : productStatusFilter === 'Out of Stock' ? 'out_of_stock' : productStatusFilter.toLowerCase();
      if (product.status !== matchStatus) return false;
    }
    return true;
  });

  const filteredOrders = recentOrders.filter(order => {
    if (orderSearchTerm && !order.id.toLowerCase().includes(orderSearchTerm.toLowerCase()) && !order.customer.toLowerCase().includes(orderSearchTerm.toLowerCase())) return false;
    if (orderStatusFilter !== 'All Orders' && order.status.toLowerCase() !== orderStatusFilter.toLowerCase()) return false;
    return true;
  });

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
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors relative"
                >
                  <FaBell className="text-xl" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl z-50 text-gray-900 border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                      <h4 className="font-bold">Notifications</h4>
                      <button className="text-blue-600 text-xs">Mark all read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      <div className="p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors">
                        <p className="text-sm font-bold">New Order Received 📦</p>
                        <p className="text-xs text-gray-600">Order #TL-8923 has been placed.</p>
                        <p className="text-[10px] text-gray-400 mt-1">2 minutes ago</p>
                      </div>
                      <div className="p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors">
                        <p className="text-sm font-bold">Payout Successful ✅</p>
                        <p className="text-xs text-gray-600">KSh 12,000 has been sent to your M-Pesa.</p>
                        <p className="text-[10px] text-gray-400 mt-1">1 hour ago</p>
                      </div>
                      <div className="p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors">
                        <p className="text-sm font-bold">Low Stock Warning ⚠️</p>
                        <p className="text-xs text-gray-600">"Premium Cotton T-Shirt" is running low (2 units left).</p>
                        <p className="text-[10px] text-gray-400 mt-1">3 hours ago</p>
                      </div>
                    </div>
                    <div className="p-2 text-center border-t">
                      <button className="text-sm text-gray-500 hover:text-blue-600 py-1">View all notifications</button>
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={() => setShowSettings(true)}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
              >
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
              {stats.map((stat, index) => {
                // Dynamically override values from metrics state for specific cards
                let displayValue = stat.value;
                if (stat.title === 'Total Revenue') displayValue = metrics.totalRevenue;
                if (stat.title === 'Total Orders') displayValue = metrics.totalOrders;
                if (stat.title === 'Products Listed') displayValue = products.length.toString();
                if (stat.title === 'Conversion Rate') displayValue = metrics.conversionRate;

                return (
                  <div key={index} className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                      {stat.icon}
                    </div>
                    <p className="text-gray-500 text-xs">{stat.title}</p>
                    <p className="text-xl font-bold text-gray-900">{displayValue}</p>
                    <p className="text-xs mt-1">
                      <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-500'}>
                        {stat.change}
                      </span>
                      <span className="text-gray-400 ml-1">{stat.period}</span>
                    </p>
                  </div>
                );
              })}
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
              <button 
                onClick={() => setShowCreateSale(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105 text-left"
              >
                <FaTags className="text-2xl mb-2" />
                <span className="font-semibold block">Create Sale</span>
              </button>
              <button 
                onClick={handleExportData}
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105 text-left"
              >
                <FaFileExport className="text-2xl mb-2" />
                <span className="font-semibold block">Export Data</span>
              </button>
              <button 
                onClick={() => setShowPayouts(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-xl shadow hover:shadow-lg transition-all hover:scale-105 text-left"
              >
                <FaWallet className="text-2xl mb-2" />
                <span className="font-semibold block">Payouts</span>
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
                    {filteredOrders.map((order) => (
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
                    value={productSearchTerm}
                    onChange={(e) => setProductSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                </div>
                <select 
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Categories</option>
                  <option>Men</option>
                  <option>Women</option>
                  <option>Unisex</option>
                  <option>Accessories</option>
                </select>
                <select 
                  value={productStatusFilter}
                  onChange={(e) => setProductStatusFilter(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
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
              {filteredProducts.map((product) => (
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
                      <button 
                        onClick={() => {
                          setEditingProduct(product);
                          setShowEditProduct(true);
                        }}
                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-1 text-sm">
                        <FaEdit /> Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="flex-1 border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 flex items-center justify-center gap-1 text-sm">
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
                      value={orderSearchTerm}
                      onChange={(e) => setOrderSearchTerm(e.target.value)}
                      placeholder="Search orders..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                  </div>
                  <select 
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg">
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
                  {filteredOrders.map((order) => (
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

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h2>
            <div className="bg-white rounded-xl shadow-sm p-6">
               <div className="space-y-4">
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
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <p className="text-gray-600 mb-6">Analytics overview showing sales trends, customer behavior, and inventory reports.</p>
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
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Store Settings</h2>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <form className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                  <input type="text" defaultValue="FashionHub" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Store Description</label>
                  <textarea defaultValue="Premium clothing for all." rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
                <button type="button" onClick={() => alert("Settings saved successfully!")} className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium font-bold">Save Changes</button>
              </form>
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
              <form className="space-y-6" onSubmit={handleAddSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Premium Cotton T-Shirt"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select 
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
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
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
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
                      required
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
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
                      value={newProduct.sku}
                      onChange={(e) => setNewProduct({...newProduct, sku: e.target.value})}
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
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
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

      {/* Edit Product Modal */}
      {showEditProduct && editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Edit Product</h3>
                <button 
                  onClick={() => setShowEditProduct(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes size={24} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <form className="space-y-6" onSubmit={handleEditSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select 
                      value={editingProduct.category}
                      onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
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
                      required
                      value={editingProduct.price}
                      onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                      required
                      value={editingProduct.stock}
                      onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="flex gap-4 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowEditProduct(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Create Sale Modal */}
      {showCreateSale && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Create New Sale</h3>
                <button onClick={() => setShowCreateSale(false)} className="text-gray-500 hover:text-gray-700">
                  <FaTimes size={24} />
                </button>
              </div>
            </div>
            <div className="p-6">
              <form onSubmit={handleCreateSale} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Discount Percentage (%)</label>
                  <div className="relative">
                    <FaPercentage className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      min="1"
                      max="99"
                      required
                      value={saleData.discountPercentage}
                      onChange={(e) => setSaleData({...saleData, discountPercentage: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Apply to Category</label>
                  <select
                    value={saleData.category}
                    onChange={(e) => setSaleData({...saleData, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All Categories</option>
                    <option>Men</option>
                    <option>Women</option>
                    <option>Unisex</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setShowCreateSale(false)} className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700">Apply Discount</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Payouts Modal */}
      {showPayouts && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Request Payout</h3>
                <button onClick={() => setShowPayouts(false)} className="text-gray-500 hover:text-gray-700">
                  <FaTimes size={24} />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="bg-orange-50 p-4 rounded-xl mb-6">
                <p className="text-orange-800 text-sm font-semibold uppercase">Available Balance</p>
                <h4 className="text-3xl font-bold text-orange-900">{metrics.totalRevenue}</h4>
                <p className="text-orange-700 text-xs mt-1">Settlement period: 24-48 hours</p>
              </div>
              <form onSubmit={handlePayoutRequest} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Withdrawal Amount (KSh)</label>
                  <input
                    type="number"
                    required
                    placeholder="Enter amount"
                    value={payoutData.amount}
                    onChange={(e) => setPayoutData({...payoutData, amount: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                  <select
                    value={payoutData.paymentMethod}
                    onChange={(e) => setPayoutData({...payoutData, paymentMethod: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option>M-Pesa</option>
                    <option>Bank Transfer</option>
                    <option>PayPal</option>
                  </select>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setShowPayouts(false)} className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">Request Transfer</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Store Settings</h3>
                <button onClick={() => setShowSettings(false)}><FaTimes /></button>
              </div>
            </div>
            <div className="p-6 space-y-8">
              <section>
                <h4 className="font-bold text-gray-900 mb-4 border-b pb-2 flex items-center gap-2">
                  <FaStore className="text-blue-600" /> Store Profile
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Store Name</label>
                    <input type="text" defaultValue="FashionHub Store" className="w-full p-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Contact Email</label>
                    <input type="email" defaultValue="sales@fashionhub.com" className="w-full p-2 border rounded-lg" />
                  </div>
                </div>
              </section>

              <section>
                <h4 className="font-bold text-gray-900 mb-4 border-b pb-2 flex items-center gap-2">
                  <FaBell className="text-purple-600" /> Notifications
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked />
                    <span>Email notifications for new orders</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked />
                    <span>SMS alerts for payouts</span>
                  </label>
                </div>
              </section>

              <section>
                <h4 className="font-bold text-gray-900 mb-4 border-b pb-2 flex items-center gap-2">
                  <FaWallet className="text-orange-600" /> Payout Information
                </h4>
                <div>
                  <label className="block text-sm font-medium mb-1">Default Payout Method</label>
                  <select className="w-full p-2 border rounded-lg">
                    <option>M-Pesa (+254 *** *** 890)</option>
                    <option>Bank Account (Equity Bank)</option>
                  </select>
                </div>
              </section>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button onClick={() => setShowSettings(false)} className="px-6 py-2 border rounded-lg">Cancel</button>
                <button onClick={() => { toast.success("Settings saved!"); setShowSettings(false); }} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
