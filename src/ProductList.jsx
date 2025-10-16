import { useState } from 'react';
import './ProductList.css';

function ProductList() {
  const products = [
    { id: 1, name: 'Notebook', price: 50, category: 'Stationery' },
    { id: 2, name: 'Pen', price: 10, category: 'Stationery' },
    { id: 3, name: 'Backpack', price: 500, category: 'Bags' },
    { id: 4, name: 'Laptop', price: 50000, category: 'Electronics' },
    { id: 5, name: 'Phone', price: 30000, category: 'Electronics' },
    { id: 6, name: 'Handbag', price: 800, category: 'Bags' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="container">
      <h1>Product List</h1>
      
      <div className="filter-buttons">
        <button onClick={() => setSelectedCategory('All')}>All</button>
        <button onClick={() => setSelectedCategory('Stationery')}>Stationery</button>
        <button onClick={() => setSelectedCategory('Bags')}>Bags</button>
        <button onClick={() => setSelectedCategory('Electronics')}>Electronics</button>
      </div>

      <ul className="product-list">
        {filteredProducts.map(product => (
          <li key={product.id} className="product-item">
            <span className="product-name">{product.name}</span>
            <span className="product-price">₹{product.price}</span>
            <span className="product-category">{product.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
