import React, { useState } from 'react';
import { FaFilter, FaSortAmountDown, FaSearch } from 'react-icons/fa';
import ProductGrid from '../../components/products/ProductGrid';

const Shop = () => {
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: [0, 10000],
    sortBy: 'featured',
  });

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'men', name: "Men's Wear" },
    { id: 'women', name: "Women's Wear" },
    { id: 'kids', name: "Kids & Babies" },
    { id: 'shoes', name: 'Footwear' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'local', name: 'Local Designers' },
    { id: 'sale', name: 'On Sale' },
  ];

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'newest', name: 'Newest First' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Top Rated' },
    { id: 'popular', name: 'Most Popular' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Shop Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop Fashion</h1>
          <p className="text-gray-600 mb-8">
            Discover curated collections from local and international brands
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands, or styles..."
                className="w-full px-6 py-4 pl-14 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              <FaSearch className="absolute left-5 top-5 text-gray-400 text-xl" />
              <button className="absolute right-3 top-3 bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FaFilter /> Filters
                </h2>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Clear All
                </button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label
                      key={cat.id}
                      className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={cat.id}
                        checked={filters.category === cat.id}
                        onChange={(e) => setFilters({...filters, category: e.target.value})}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-3 text-gray-700">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">KSh 0</span>
                    <span className="text-gray-600">KSh 10,000+</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters({...filters, priceRange: [0, parseInt(e.target.value)]})}
                    className="w-full"
                  />
                  <div className="text-center">
                    <span className="font-bold text-blue-600">
                      KSh 0 - KSh {filters.priceRange[1].toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Black', color: 'bg-black' },
                    { name: 'White', color: 'bg-white border' },
                    { name: 'Blue', color: 'bg-blue-600' },
                    { name: 'Red', color: 'bg-red-600' },
                    { name: 'Green', color: 'bg-green-600' },
                    { name: 'Gray', color: 'bg-gray-400' },
                  ].map((color) => (
                    <button
                      key={color.name}
                      className={`w-8 h-8 rounded-full ${color.color} hover:ring-2 hover:ring-offset-2 hover:ring-blue-500`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-gray-600">
                  Showing <span className="font-bold">1-12</span> of{' '}
                  <span className="font-bold">248</span> products
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <FaSortAmountDown className="text-gray-500" />
                    <select
                      value={filters.sortBy}
                      onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                      className="border-none bg-transparent focus:outline-none focus:ring-0"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          Sort by: {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-gray-600">View:</span>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">Grid</button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">List</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <ProductGrid filters={filters} />

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Previous
                </button>
                {[1, 2, 3, '...', 8, 9, 10].map((num, index) => (
                  <button
                    key={index}
                    className={`px-4 py-2 border rounded-lg ${
                      num === 1
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;