import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaShare, FaTruck, FaShieldAlt, FaExchangeAlt } from 'react-icons/fa';
import { GiReturnArrow } from 'react-icons/gi';

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('black');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  // Mock product data - In real app, fetch from API
  const product = {
    id: id || 1,
    name: 'Premium Cotton T-Shirt',
    brand: 'ThreadLink Essentials',
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    rating: 4.5,
    reviewCount: 128,
    description: 'Made from 100% organic cotton, this premium t-shirt offers exceptional comfort and durability. Perfect for everyday wear in Nairobi\'s climate.',
    features: [
      '100% Organic Cotton',
      'Breathable & Comfortable',
      'Pre-shrunk fabric',
      'Ethically produced in Kenya',
      'Machine washable'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', value: 'bg-black' },
      { name: 'White', value: 'bg-white border' },
      { name: 'Navy Blue', value: 'bg-blue-900' },
      { name: 'Olive Green', value: 'bg-green-800' }
    ],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820'
    ]
  };

  const reviews = [
    {
      id: 1,
      user: 'John M.',
      rating: 5,
      date: '2024-02-15',
      comment: 'Perfect fit and very comfortable! The quality is excellent for the price.',
      helpful: 24
    },
    {
      id: 2,
      user: 'Sarah W.',
      rating: 4,
      date: '2024-02-10',
      comment: 'Great shirt, but runs a bit small. Would recommend sizing up.',
      helpful: 18
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li><a href="/" className="hover:text-blue-600">Home</a></li>
            <li>/</li>
            <li><a href="/shop" className="hover:text-blue-600">Shop</a></li>
            <li>/</li>
            <li><a href="/shop?category=men" className="hover:text-blue-600">Men</a></li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 p-8">
            {/* Product Images */}
            <div>
              <div className="mb-4">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-xl"
                />
              </div>
              <div className="flex gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      activeImage === index ? 'border-blue-600' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <span className="text-blue-600 font-semibold">{product.brand}</span>
                <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>
                
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-gray-600">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                  <span className="text-green-600 font-semibold">In Stock</span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-gray-900">
                    KSh {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-2xl text-gray-500 line-through">
                        KSh {product.originalPrice.toLocaleString()}
                      </span>
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold">
                        Save {product.discount}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-gray-600 mb-4">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Select Size</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border-2 rounded-lg font-medium ${
                        selectedSize === size
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Select Color</h3>
                <div className="flex gap-4">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-12 h-12 rounded-full border-4 ${
                        selectedColor === color.name
                          ? 'border-blue-600'
                          : 'border-gray-200'
                      } ${color.value}`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity & Actions */}
              <div className="mb-8">
                <div className="flex items-center gap-6">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-6 py-3 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-3">
                      <FaShoppingCart /> Add to Cart
                    </button>
                    <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <FaHeart className="text-gray-600" />
                    </button>
                    <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <FaShare className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="border-t border-gray-200 pt-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <FaTruck className="text-blue-600 text-xl" />
                    <div>
                      <div className="font-semibold">Free Delivery</div>
                      <div className="text-sm text-gray-600">Nairobi & major towns</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <GiReturnArrow className="text-blue-600 text-xl" />
                    <div>
                      <div className="font-semibold">Easy Returns</div>
                      <div className="text-sm text-gray-600">7-day return policy</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaShieldAlt className="text-blue-600 text-xl" />
                    <div>
                      <div className="font-semibold">Quality Guarantee</div>
                      <div className="text-sm text-gray-600">Premium materials</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaExchangeAlt className="text-blue-600 text-xl" />
                    <div>
                      <div className="font-semibold">Size Exchange</div>
                      <div className="text-sm text-gray-600">Free size exchange</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Review Summary Section */}
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            AI Review Summary 🤖
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">94%</div>
              <div className="font-semibold text-gray-900">Positive Reviews</div>
              <div className="text-sm text-gray-600 mt-1">Customers love the quality</div>
            </div>
            <div className="bg-green-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-green-600 mb-2">4.8/5</div>
              <div className="font-semibold text-gray-900">Comfort Rating</div>
              <div className="text-sm text-gray-600 mt-1">Extremely comfortable fit</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">TTS</div>
              <div className="font-semibold text-gray-900">Size Recommendation</div>
              <div className="text-sm text-gray-600 mt-1">True to size for most</div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700">
              Write a Review
            </button>
          </div>
          
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="font-semibold text-gray-900">{review.user}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`${
                              i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-gray-500 text-sm">{review.date}</span>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:text-gray-700 text-sm">
                    Helpful ({review.helpful})
                  </button>
                </div>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;