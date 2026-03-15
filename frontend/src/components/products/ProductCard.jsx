import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';

import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const displayPrice = product.onSale ? product.salePrice : product.price;
  const originalPrice = product.onSale ? product.price : null;

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* Product Image */}
        <div className="relative overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.onSale && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                SALE
              </span>
            )}
            {product.featured && (
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                FEATURED
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist
              }}
              className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
              title="Add to wishlist"
            >
              <FaHeart size={18} />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-5">
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase font-medium">
              {product.brand || product.category}
            </span>
          </div>

          <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 mr-2">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  size={14}
                  className={i < Math.floor(product.rating || 4.5) ? 'fill-current' : 'fill-gray-300'}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              ({product.reviews || 0})
            </span>
          </div>

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-gray-900">
                KSh {displayPrice.toLocaleString()}
              </span>
              {originalPrice && (
                <span className="text-sm text-gray-500 line-through ml-2">
                  KSh {originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
            >
              <FaShoppingCart size={14} />
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;