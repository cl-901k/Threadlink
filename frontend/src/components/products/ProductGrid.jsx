import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ filters }) => {
  // Mock products data
  const products = [
    {
      id: 1,
      name: 'Premium Cotton T-Shirt',
      category: 'men',
      price: 2499,
      salePrice: 1999,
      onSale: true,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
      description: '100% organic cotton, perfect for everyday wear',
      featured: true
    },
    {
      id: 2,
      name: 'Designer Denim Jacket',
      category: 'men',
      price: 5999,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
      description: 'Classic denim jacket with modern fit',
      featured: true
    },
    {
      id: 3,
      name: 'Summer Dress',
      category: 'women',
      price: 3499,
      salePrice: 2999,
      onSale: true,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43',
      description: 'Light and breezy summer dress',
      isNew: true
    },
    {
      id: 4,
      name: 'Casual Hoodie',
      category: 'men',
      price: 4499,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
      description: 'Comfortable hoodie for casual wear'
    },
    {
      id: 5,
      name: 'Formal Shirt',
      category: 'men',
      price: 2999,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
      description: 'Premium formal shirt for office wear'
    },
    {
      id: 6,
      name: 'Designer Handbag',
      category: 'accessories',
      price: 7999,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3',
      description: 'Elegant designer handbag',
      featured: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;