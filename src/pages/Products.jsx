import React, { useState, useEffect } from 'react';
import axios from 'axios';
const Products = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products').then(res => setProducts(res.data)).catch(err => console.error("Database error:", err))
  })

// 1. دالة الإضافة للسلة (POST)
const handleAddToCart = (productId) => {
  axios.post('http://127.0.0.1:8000/api/cart/add', {
    product_id: productId,
    quantity: 1 // بنبعت كمية افتراضية 1
  })
  .then(response => {
    setShowModal(true); 
  })
  .catch(error => {
    console.error("Error adding:", error);
    alert("Check if Laravel is running!");
  });
};

// 2. دالة الحذف من السلة (DELETE)
// ملحوظة: الحذف بيحتاج الـ ID بتاع الصف في جدول الـ cart


return (
  <div className='container mt-5'>
    <h2 className='text-center mb-4'>Our Pet Products</h2>
    <div className='row'>
      {products.map(product => (
        <div className='col-md-4 mb-4' key={product.id}>
          <div className='card shadow-sm'>
            <img src={`https://placedog.net/400/300?id=${product.id}`} className='card-img-top' alt={product.name} />
            <div className='card-body text-center'>
              <h5 className='card-title'>{product.name}</h5>
              <p className='card-text text-primary fw-bold'>${product.price}</p>
              <button className='btn btn-primary' onClick={() => handleAddToCart(product.id)}>
                Add to Cart 
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)
};
export default Products;