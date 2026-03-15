import React from 'react';
import { Link } from 'react-router-dom';
import { FaTruck, FaShieldAlt, FaExchangeAlt, FaCreditCard } from 'react-icons/fa';
import { GiHanger, GiShirt, GiRunningShoe, GiNecklace } from 'react-icons/gi';
import ProductGrid from '../../components/products/ProductGrid';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const categories = [
    { 
      id: 'men', 
      name: 'Men\'s Fashion', 
      icon: <GiShirt className="text-4xl" />,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b',
      count: 245
    },
    { 
      id: 'women', 
      name: 'Women\'s Fashion', 
      icon: <GiHanger className="text-4xl" />,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d',
      count: 312
    },
    { 
      id: 'shoes', 
      name: 'Footwear', 
      icon: <GiRunningShoe className="text-4xl" />,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772',
      count: 189
    },
    { 
      id: 'accessories', 
      name: 'Accessories', 
      icon: <GiNecklace className="text-4xl" />,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f',
      count: 156
    },
  ];

  const features = [
    {
      icon: <FaTruck />,
      title: 'Free Delivery',
      description: 'On orders above KSh 2,500 within Nairobi'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Quality Guarantee',
      description: '7-day return policy on all items'
    },
    {
      icon: <FaExchangeAlt />,
      title: 'Easy Returns',
      description: 'Hassle-free return process'
    },
    {
      icon: <FaCreditCard />,
      title: 'Secure Payments',
      description: 'M-Pesa & card payments secured'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Smart Fashion for <span className="text-blue-300">Modern Kenya</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl">
                Discover AI-powered recommendations, smart review summaries, and support 
                local designers on Kenya's intelligent fashion platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg text-center transition-all hover:scale-105"
                >
                  Start Shopping
                </Link>
                <Link
                  to={user?.role === 'seller' ? "/seller" : "/register?type=seller"}
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg text-center"
                >
                  Become a Seller
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
                  alt="Men's fashion"
                  className="rounded-xl shadow-2xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
                  alt="Women's fashion"
                  className="rounded-xl shadow-2xl mt-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our curated collections tailored for the Kenyan market
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      {category.icon}
                      <h3 className="text-xl font-bold">{category.name}</h3>
                    </div>
                    <p className="text-sm">{category.count} products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Shop With ThreadLink?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the future of fashion shopping in Kenya
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-blue-600 text-4xl mb-6 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Smart Shopping with <span className="text-blue-600">AI</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                    <span className="font-bold text-xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Personalized Recommendations</h3>
                    <p className="text-gray-600">
                      Our AI learns your style and suggests items you'll love
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                    <span className="font-bold text-xl">💬</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Review Summaries</h3>
                    <p className="text-gray-600">
                      Get quick insights from hundreds of customer reviews
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                    <span className="font-bold text-xl">📊</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Seller Analytics</h3>
                    <p className="text-gray-600">
                      Local designers get powerful insights to grow their business
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
                alt="AI Technology"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Fashion Experience?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of Kenyans who shop smarter with ThreadLink
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105"
            >
              Create Free Account
            </Link>
            <Link
              to="/shop"
              className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;