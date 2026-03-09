import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaStar, FaStarHalf, FaReply, 
  FaFlag, FaCheck, FaTrash, FaFilter, FaSearch,
  FaThumbsUp, FaUser, FaCalendarAlt
} from 'react-icons/fa';

const Reviews = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const reviews = [
    {
      id: 1,
      customer: 'Alice Muthoni',
      rating: 5,
      date: '2026-02-10',
      comment: 'Excellent quality! The fabric is so soft and comfortable. Fits perfectly. Will definitely buy again!',
      product: 'Premium Cotton T-Shirt',
      productImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      helpful: 12,
      replied: true,
      verified: true
    },
    {
      id: 2,
      customer: 'Brian Kipruto',
      rating: 4,
      date: '2026-02-09',
      comment: 'Great fit, runs slightly large though. Quality is good, would recommend sizing down.',
      product: 'Designer Denim Jacket',
      productImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
      helpful: 8,
      replied: false,
      verified: true
    },
    {
      id: 3,
      customer: 'Cynthia Achieng',
      rating: 5,
      date: '2026-02-08',
      comment: 'Beautiful dress, got so many compliments! The material is high quality and the stitching is perfect.',
      product: 'Summer Dress',
      productImage: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43',
      helpful: 15,
      replied: true,
      verified: true
    },
    {
      id: 4,
      customer: 'Daniel Omondi',
      rating: 5,
      date: '2026-02-07',
      comment: 'Perfect for casual wear. Very comfortable and stylish. The hoodie is warm but not too heavy.',
      product: 'Casual Hoodie',
      productImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
      helpful: 6,
      replied: false,
      verified: true
    },
    {
      id: 5,
      customer: 'Esther Wanjiku',
      rating: 3,
      date: '2026-02-06',
      comment: 'The sandals are nice but took a while to break in. They are comfortable now but initially caused blisters.',
      product: 'Leather Sandals',
      productImage: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2',
      helpful: 4,
      replied: true,
      verified: true
    },
    {
      id: 6,
      customer: 'Francis Kipchoge',
      rating: 5,
      date: '2026-02-05',
      comment: 'Beautiful African print shirt! The colors are vibrant and the fit is perfect. Great for events.',
      product: 'African Print Shirt',
      productImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
      helpful: 10,
      replied: false,
      verified: true
    }
  ];

  const stats = [
    { label: 'Total Reviews', value: reviews.length, color: 'bg-blue-500' },
    { label: 'Average Rating', value: '4.5 ★', color: 'bg-yellow-500' },
    { label: '5-Star Reviews', value: reviews.filter(r => r.rating === 5).length, color: 'bg-green-500' },
    { label: 'Pending Reply', value: reviews.filter(r => !r.replied).length, color: 'bg-orange-500' },
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
        stars.push(<FaStarHalf key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" />);
      }
    }
    return stars;
  };

  const filteredReviews = reviews.filter(review => {
    if (searchTerm && !review.comment.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !review.customer.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filter === 'pending' && review.replied) return false;
    if (filter === 'replied' && !review.replied) return false;
    if (filter === 'high' && review.rating < 4) return false;
    if (filter === 'low' && review.rating > 3) return false;
    return true;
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
              <h1 className="text-2xl font-bold text-gray-900">Customer Reviews</h1>
              <p className="text-sm text-gray-600">Manage and respond to customer feedback</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl mb-4`}>
                {index === 0 && '📊'}
                {index === 1 && '⭐'}
                {index === 2 && '🎯'}
                {index === 3 && '💬'}
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            </div>
            
            <select 
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Reviews</option>
              <option value="pending">Pending Reply</option>
              <option value="replied">Replied</option>
              <option value="high">High Rating (4-5★)</option>
              <option value="low">Low Rating (1-3★)</option>
            </select>
            
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Highest Rating</option>
              <option>Lowest Rating</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-wrap gap-6">
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0">
                  <img 
                    src={review.productImage} 
                    alt={review.product}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                {/* Review Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900">{review.product}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex gap-1">
                          {renderStars(review.rating)}
                        </div>
                        <span className="text-sm text-gray-600">
                          {review.rating}.0
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {review.verified && (
                        <span className="flex items-center gap-1 text-green-600 text-sm bg-green-50 px-2 py-1 rounded-full">
                          <FaCheck size={12} /> Verified Purchase
                        </span>
                      )}
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <FaUser className="text-gray-400" size={14} />
                    <span className="font-medium text-gray-800">{review.customer}</span>
                  </div>

                  <p className="text-gray-600 mb-4">{review.comment}</p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 text-sm">
                      <FaThumbsUp /> Helpful ({review.helpful})
                    </button>
                    
                    {review.replied ? (
                      <span className="flex items-center gap-2 text-green-600 text-sm">
                        <FaCheck /> Replied
                      </span>
                    ) : (
                      <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium">
                        <FaReply /> Reply to Review
                      </button>
                    )}
                    
                    <button className="flex items-center gap-2 text-gray-500 hover:text-red-600 text-sm">
                      <FaFlag /> Report
                    </button>
                    
                    <button className="flex items-center gap-2 text-gray-500 hover:text-red-600 text-sm ml-auto">
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Showing 1-{filteredReviews.length} of {reviews.length} reviews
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
  );
};

export default Reviews;
