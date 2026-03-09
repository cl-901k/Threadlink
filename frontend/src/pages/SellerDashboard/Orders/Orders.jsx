import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaSearch, FaEye, FaTruck, FaCheck,
  FaTimes, FaPrint, FaFilePdf, FaEnvelope, FaFilter,
  FaSort, FaDownload
} from 'react-icons/fa';

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const orders = [
    { 
      id: '#ORD-001', 
      customer: 'John Mwangi', 
      email: 'john.m@email.com',
      items: [
        { name: 'Premium Cotton T-Shirt', qty: 2, price: 2499 },
        { name: 'Designer Denim Jacket', qty: 1, price: 5999 }
      ],
      total: 10997, 
      status: 'paid', 
      payment: 'M-Pesa',
      paymentRef: 'MPESA-123456',
      date: '2026-02-10',
      shipping: 'Nairobi',
      tracking: null
    },
    { 
      id: '#ORD-002', 
      customer: 'Sarah Wanjiku', 
      email: 'sarah.w@email.com',
      items: [
        { name: 'Summer Dress', qty: 2, price: 3499 },
        { name: 'Leather Sandals', qty: 1, price: 2899 }
      ],
      total: 9897, 
      status: 'shipped', 
      payment: 'Card',
      paymentRef: 'CARD-789012',
      date: '2026-02-09',
      shipping: 'Mombasa',
      tracking: 'TRK-123456'
    },
    { 
      id: '#ORD-003', 
      customer: 'David Kipchoge', 
      email: 'david.k@email.com',
      items: [
        { name: 'Premium Cotton T-Shirt', qty: 1, price: 2499 }
      ],
      total: 2499, 
      status: 'processing', 
      payment: 'M-Pesa',
      paymentRef: 'MPESA-789012',
      date: '2026-02-08',
      shipping: 'Kisumu',
      tracking: null
    },
    { 
      id: '#ORD-004', 
      customer: 'Mary Njeri', 
      email: 'mary.n@email.com',
      items: [
        { name: 'Designer Denim Jacket', qty: 1, price: 5999 },
        { name: 'African Print Shirt', qty: 2, price: 3999 },
        { name: 'Leather Sandals', qty: 1, price: 2899 }
      ],
      total: 16896, 
      status: 'delivered', 
      payment: 'Card',
      paymentRef: 'CARD-345678',
      date: '2026-02-07',
      shipping: 'Nairobi',
      tracking: 'TRK-789012'
    },
    { 
      id: '#ORD-005', 
      customer: 'Peter Omondi', 
      email: 'peter.o@email.com',
      items: [
        { name: 'Casual Hoodie', qty: 2, price: 4499 }
      ],
      total: 8998, 
      status: 'paid', 
      payment: 'M-Pesa',
      paymentRef: 'MPESA-901234',
      date: '2026-02-06',
      shipping: 'Nakuru',
      tracking: null
    },
  ];

  const statuses = ['all', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];
  
  const getStatusColor = (status) => {
    const colors = {
      'paid': 'bg-green-100 text-green-700',
      'processing': 'bg-yellow-100 text-yellow-700',
      'shipped': 'bg-blue-100 text-blue-700',
      'delivered': 'bg-purple-100 text-purple-700',
      'cancelled': 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'paid': return <FaCheck className="text-green-600" />;
      case 'processing': return <FaFilter className="text-yellow-600" />;
      case 'shipped': return <FaTruck className="text-blue-600" />;
      case 'delivered': return <FaCheck className="text-purple-600" />;
      case 'cancelled': return <FaTimes className="text-red-600" />;
      default: return null;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (searchTerm && !order.id.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !order.customer.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (selectedStatus !== 'all' && order.status !== selectedStatus) return false;
    return true;
  });

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const paidOrders = orders.filter(o => o.status === 'paid').length;
  const shippedOrders = orders.filter(o => o.status === 'shipped').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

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
              <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
              <p className="text-sm text-gray-600">Manage and track customer orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-sm text-gray-600 mb-1">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-blue-600">KSh {totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-sm text-gray-600 mb-1">Paid</p>
            <p className="text-2xl font-bold text-green-600">{paidOrders}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-sm text-gray-600 mb-1">Shipped</p>
            <p className="text-2xl font-bold text-blue-600">{shippedOrders}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <p className="text-sm text-gray-600 mb-1">Delivered</p>
            <p className="text-2xl font-bold text-purple-600">{deliveredOrders}</p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
            <FaDownload /> Export Orders
          </button>
          <button className="bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 border border-gray-300">
            <FaPrint /> Print
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by order ID or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            </div>
            
            <select 
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
            
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>This month</option>
              <option>Custom range</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Order ID</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Customer</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Items</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Total</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Payment</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Tracking</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-blue-600">{order.id}</td>
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">{order.customer}</div>
                        <div className="text-xs text-gray-500">{order.email}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm">
                        {order.items.length} item(s)
                        <button className="text-blue-600 hover:text-blue-800 text-xs block mt-1">
                          View details
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-bold">KSh {order.total.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <span className="text-sm">{order.payment}</span>
                        <div className="text-xs text-gray-500">{order.paymentRef}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">{order.date}</td>
                    <td className="py-4 px-6">
                      {order.tracking ? (
                        <span className="text-sm text-blue-600">{order.tracking}</span>
                      ) : (
                        <span className="text-sm text-gray-400">Not shipped</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-blue-50 rounded-lg text-blue-600" title="View">
                          <FaEye />
                        </button>
                        <button className="p-2 hover:bg-green-50 rounded-lg text-green-600" title="Update Status">
                          <FaTruck />
                        </button>
                        <button className="p-2 hover:bg-purple-50 rounded-lg text-purple-600" title="Print Invoice">
                          <FaFilePdf />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600" title="Contact Customer">
                          <FaEnvelope />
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
                Showing 1-5 of {orders.length} orders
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
      </div>
    </div>
  );
};

export default Orders;
