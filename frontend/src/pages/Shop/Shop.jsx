import React, { useState } from 'react';
[...Array(1)].map((_, i) => i); // placeholder for imports if needed
import { FaFilter, FaSortAmountDown, FaSearch } from 'react-icons/fa';
import ProductGrid from '../../components/products/ProductGrid';

const Shop = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: [0, 15000],
    sortBy: 'featured',
  });

  const productsPerPage = 9;

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shop Fashion</h1>
          <p className="text-gray-600 mb-8">
            Discover curated collections from local and international brands.
          </p>
          
          {/* Search Bar - Aesthetic version */}
          <div className="max-w-xl mb-4">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-6 py-4 pl-12 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm group-hover:shadow-md"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FaFilter className="text-blue-600" /> Filters
                </h2>
                <button 
                  onClick={() => setFilters({ category: 'all', priceRange: [0, 15000], sortBy: 'featured' })}
                  className="text-blue-600 hover:text-blue-800 text-xs font-bold uppercase tracking-wider"
                >
                  Reset
                </button>
              </div>

              {/* Categories */}
              <div className="mb-8 p-1">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setFilters({...filters, category: cat.id})}
                      className={`w-full text-left px-4 py-2 rounded-xl transition-all font-medium ${
                        filters.category === cat.id 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8 pb-4 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Price Range</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="0"
                    max="15000"
                    step="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters({...filters, priceRange: [0, parseInt(e.target.value)]})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-4"
                  />
                  <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                    <span className="text-gray-400 text-xs font-bold">UP TO</span>
                    <span className="text-blue-600 font-bold">KSh {filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Featured Badge Promo */}
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6 text-white overflow-hidden relative group">
                  <div className="relative z-10">
                      <h4 className="font-bold mb-2">Summer Sale!</h4>
                      <p className="text-xs text-white/80 mb-4">Get up to 40% off on all accessories</p>
                      <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-50 transition-colors">
                          Shop Now
                      </button>
                  </div>
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>
          </aside>

          {/* Products Grid Area */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-gray-500 font-medium">
                Found <span className="text-gray-900 font-bold">{totalProducts}</span> stunning items
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <FaSortAmountDown className="text-blue-500" />
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                    className="bg-transparent border-none text-gray-900 font-semibold focus:ring-0 cursor-pointer text-sm"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Actual Grid Component */}
            <ProductGrid 
              filters={filters} 
              page={currentPage} 
              onProductsLoaded={(total) => setTotalProducts(total)} 
            />

            {/* Enhanced Pagination */}
            {totalProducts > productsPerPage && (
              <div className="mt-16 flex justify-center">
                <nav className="inline-flex bg-white rounded-2xl shadow-lg p-2 border border-gray-100">
                  <button 
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="px-4 py-3 rounded-xl hover:bg-gray-50 disabled:opacity-30 transition-all font-bold text-blue-600"
                  >
                    ←
                  </button>
                  <div className="flex gap-1 px-4 border-l border-r border-gray-100">
                    {Array.from({ length: Math.ceil(totalProducts / productsPerPage) }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => handlePageChange(index + 1)}
                        className={`w-10 h-10 rounded-xl transition-all font-bold ${
                          currentPage === index + 1
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-gray-400 hover:bg-gray-50'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                  <button 
                    disabled={currentPage === Math.ceil(totalProducts / productsPerPage)}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="px-4 py-3 rounded-xl hover:bg-gray-50 disabled:opacity-30 transition-all font-bold text-blue-600"
                  >
                    →
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;