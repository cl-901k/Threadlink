import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaPlus, FaEdit, FaTrash, FaSearch,
  FaFilter, FaEye, FaCopy, FaDownload, FaTimes,
  FaCheck, FaBox, FaImage, FaSort, FaStar,
  FaDollarSign, FaTag, FaEye as FaView
} from 'react-icons/fa';

const Products = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: 'Premium Cotton T-Shirt', 
      category: 'Men',
      price: 2499, 
      cost: 1200,
      stock: 45, 
      sold: 128,
      views: 2345,
      rating: 4.5,
      revenue: 319872,
      profit: 166272,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      sku: 'TS-001',
      description: '100% organic cotton t-shirt, perfect for everyday wear',
      colors: ['Black', 'White', 'Navy'],
      sizes: ['S', 'M', 'L', 'XL'],
      created: '2026-01-15'
    },
    { 
      id: 2, 
      name: 'Designer Denim Jacket', 
      category: 'Men',
      price: 5999, 
      cost: 2800,
      stock: 12, 
      sold: 89,
      views: 1876,
      rating: 4.8,
      revenue: 534911,
      profit: 284911,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
      sku: 'DJ-002',
      description: 'Classic denim jacket with modern fit',
      colors: ['Blue', 'Black'],
      sizes: ['M', 'L', 'XL'],
      created: '2026-01-10'
    },
    { 
      id: 3, 
      name: 'Summer Dress', 
      category: 'Women',
      price: 3499, 
      cost: 1500,
      stock: 28, 
      sold: 156,
      views: 3210,
      rating: 4.7,
      revenue: 545844,
      profit: 311844,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43',
      sku: 'DR-003',
      description: 'Light and breezy summer dress',
      colors: ['Yellow', 'White', 'Blue'],
      sizes: ['S', 'M', 'L'],
      created: '2026-01-05'
    },
    { 
      id: 4, 
      name: 'Casual Hoodie', 
      category: 'Unisex',
      price: 4499, 
      cost: 2000,
      stock: 0, 
      sold: 67,
      views: 1543,
      rating: 4.4,
      revenue: 301433,
      profit: 167433,
      status: 'out_of_stock',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
      sku: 'HD-004',
      description: 'Comfortable hoodie for casual wear',
      colors: ['Gray', 'Black', 'Navy'],
      sizes: ['S', 'M', 'L', 'XL'],
      created: '2026-01-20'
    },
    { 
      id: 5, 
      name: 'Leather Sandals', 
      category: 'Women',
      price: 2899, 
      cost: 1200,
      stock: 34, 
      sold: 92,
      views: 1876,
      rating: 4.6,
      revenue: 266708,
      profit: 156308,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2',
      sku: 'SD-005',
      description: 'Comfortable leather sandals',
      colors: ['Brown', 'Black', 'Tan'],
      sizes: ['36', '37', '38', '39', '40'],
      created: '2026-01-18'
    },
    { 
      id: 6, 
      name: 'African Print Shirt', 
      category: 'Men',
      price: 3999, 
      cost: 1800,
      stock: 18, 
      sold: 76,
      views: 2098,
      rating: 4.9,
      revenue: 303924,
      profit: 167124,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
      sku: 'SH-006',
      description: 'Vibrant African print shirt',
      colors: ['Multi'],
      sizes: ['M', 'L', 'XL', 'XXL'],
      created: '2026-01-12'
    },
  ]);

  const categories = ['All', 'Men', 'Women', 'Unisex', 'Accessories'];
  const statuses = ['All', 'Active', 'Out of Stock', 'Low Stock'];

  const stats = [
    { label: 'Total Products', value: products.length, icon: <FaBox />, color: 'bg-blue-500' },
    { label: 'Active Products', value: products.filter(p => p.status === 'active').length, icon: <FaCheck />, color: 'bg-green-500' },
    { label: 'Out of Stock', value: products.filter(p => p.status === 'out_of_stock').length, icon: <FaTimes />, color: 'bg-red-500' },
    { label: 'Low Stock (<10)', value: products.filter(p => p.stock > 0 && p.stock < 10).length, icon: <FaFilter />, color: 'bg-yellow-500' },
    { label: 'Total Revenue', value: `KSh ${products.reduce((sum, p) => sum + p.revenue, 0).toLocaleString()}`, icon: <FaDollarSign />, color: 'bg-purple-500' },
    { label: 'Total Profit', value: `KSh ${products.reduce((sum, p) => sum + p.profit, 0).toLocaleString()}`, icon: <FaTag />, color: 'bg-indigo-500' },
  ];

  const getStatusBadge = (status, stock) => {
    if (stock < 10 && stock > 0) {
      return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium">Low Stock</span>;
    }
    switch(status) {
      case 'active':
        return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">Active</span>;
      case 'out_of_stock':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">Out of Stock</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  const filteredProducts = products.filter(product => {
    if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !product.sku.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (selectedCategory !== 'all' && product.category.toLowerCase() !== selectedCategory.toLowerCase()) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'name': return a.name.localeCompare(b.name);
      case 'price': return b.price - a.price;
      case 'stock': return b.stock - a.stock;
      case 'sold': return b.sold - a.sold;
      case 'revenue': return b.revenue - a.revenue;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link 
              to="/seller" 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <FaArrowLeft className="text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
              <p className="text-sm text-gray-600">Manage your inventory and product listings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white mb-3`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg"
          >
            <FaPlus /> Add New Product
          </button>
          
          <button className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 border border-gray-300">
            <FaDownload /> Export CSV
          </button>
          
          <button className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 border border-gray-300">
            <FaCopy /> Duplicate
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by product name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            </div>
            
            <select 
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat.toLowerCase()}>{cat}</option>
              ))}
            </select>
            
            <select 
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="stock">Sort by Stock</option>
              <option value="sold">Sort by Sales</option>
              <option value="revenue">Sort by Revenue</option>
            </select>
            
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              {statuses.map(status => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="w-8 px-6 py-4">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Product</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">SKU</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Category</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Price</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Cost</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Profit</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Stock</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Sold</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Revenue</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Rating</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">Views: {product.views}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">{product.sku}</td>
                    <td className="py-4 px-6 text-sm text-gray-600">{product.category}</td>
                    <td className="py-4 px-6 font-medium">KSh {product.price.toLocaleString()}</td>
                    <td className="py-4 px-6 text-gray-600">KSh {product.cost.toLocaleString()}</td>
                    <td className="py-4 px-6 font-medium text-green-600">KSh {product.profit.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`font-medium ${
                        product.stock === 0 ? 'text-red-600' : 
                        product.stock < 10 ? 'text-yellow-600' : 'text-gray-900'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 px-6">{product.sold}</td>
                    <td className="py-4 px-6 font-medium text-blue-600">
                      KSh {product.revenue.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <FaStar className="text-yellow-400" />
                        <span>{product.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(product.status, product.stock)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setSelectedProduct(product);
                            setShowEditModal(true);
                          }}
                          className="p-2 hover:bg-blue-50 rounded-lg text-blue-600"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg text-red-600" title="Delete">
                          <FaTrash />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600" title="View">
                          <FaEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Showing 1-{sortedProducts.length} of {products.length} products
              </p>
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

        {/* Bulk Actions */}
        <div className="mt-4 bg-blue-50 rounded-xl p-4">
          <div className="flex items-center gap-4">
            <span className="font-medium text-blue-800">Bulk Actions:</span>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
              Update Prices
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
              Update Stock
            </button>
            <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm hover:bg-yellow-700">
              Change Category
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
              Delete Selected
            </button>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaTimes className="text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Premium Cotton T-Shirt"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SKU *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="TS-001"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Men</option>
                      <option>Women</option>
                      <option>Unisex</option>
                      <option>Accessories</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price (KSh) *
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="2499"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cost (KSh) *
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="1200"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock Quantity *
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Colors (comma separated)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Black, White, Navy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sizes (comma separated)
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="S, M, L, XL"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe your product..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Images
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                    <FaImage className="mx-auto text-gray-400 text-4xl mb-3" />
                    <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-400 mt-1">PNG, JPG up to 5MB each</p>
                  </div>
                </div>

                <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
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
      {showEditModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Edit Product</h2>
                <button 
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaTimes className="text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <form className="space-y-6">
                {/* Similar form as Add but pre-filled with selectedProduct data */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Product Name
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedProduct.name}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SKU
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedProduct.sku}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select 
                      defaultValue={selectedProduct.category}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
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
                      defaultValue={selectedProduct.price}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock
                    </label>
                    <input
                      type="number"
                      defaultValue={selectedProduct.stock}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows="4"
                    defaultValue={selectedProduct.description}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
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
    </div>
  );
};

export default Products;
