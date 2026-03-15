import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import axios from 'axios';

const ProductGrid = ({ filters, page, onProductsLoaded }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const productsPerPage = 9;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { category, sortBy, priceRange } = filters;
        const offset = (page - 1) * productsPerPage;
        
        const response = await axios.get('http://localhost:5000/api/products', {
          params: {
            category,
            sortBy,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            limit: productsPerPage,
            offset
          }
        });
        
        setProducts(response.data.products);
        if (onProductsLoaded) {
          onProductsLoaded(response.data.total);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters, page]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-4 animate-pulse border border-gray-100">
            <div className="w-full h-56 bg-gray-100 rounded-xl mb-4"></div>
            <div className="h-4 bg-gray-100 rounded-full w-3/4 mb-3"></div>
            <div className="h-4 bg-gray-100 rounded-full w-1/2 mb-6"></div>
            <div className="flex justify-between items-center">
              <div className="h-8 bg-gray-100 rounded-lg w-1/3"></div>
              <div className="h-10 bg-gray-100 rounded-lg w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-3xl shadow-sm border border-dashed border-gray-200">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-5xl">
          🔍
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No matching products</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          We couldn't find anything matching your current filters. Try adjusting your price range or exploring other categories.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-8 text-blue-600 font-bold hover:underline"
        >
          Clear all filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={{
            ...product,
            onSale: product.on_sale,
            salePrice: product.on_sale ? parseFloat(product.discount_price) : null,
            price: parseFloat(product.price),
            rating: product.rating || (4 + Math.random()), // Fallback rating
            reviews: product.reviews || Math.floor(Math.random() * 200 + 10), // Fallback reviews
            brand: product.brand || 'ThreadLink Designer'
          }} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;