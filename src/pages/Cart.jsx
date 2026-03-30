import axios from 'axios';
import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = React.useState([]);
  React.useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/cart').then(res => setCartItems(res.data)).catch(err => console.error("Cart Error:", err));
  }, []);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const handleRemoveFromCart = (cartId) => {
    axios.delete(`http://127.0.0.1:8000/api/cart/${cartId}`)
    .then(response => {
      setCartItems(prev => prev.filter(item => item.id !== acrtId));
    })
    .catch(error =>{
      console.error("error:" ,error);
      alert("gkubkjb");
    });
  };
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Your Shopping Cart</h2>
      <div className="row">
        {/* قائمة المنتجات في السلة */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-3 mb-4">
            {cartItems.map(item => (
              <div key={item.id} className="d-flex align-items-center justify-content-between border-bottom py-3">
                <div className="d-flex align-items-center">
                  <img src={item.img} alt={item.name} className="rounded-3 me-3" style={{width: '70px', height: '70px', objectFit: 'cover'}} />
                  <div>
                    <h6 className="mb-0 fw-bold">{item.name}</h6>
                    <small className="text-muted">${item.price} each</small>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <span className="mx-3 fw-bold">Qty: {item.quantity}</span>
                  <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => handleRemoveFromCart(item.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ملخص الطلب */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-light">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span className="text-success">Free</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-4">
              <span className="fw-bold">Total</span>
              <span className="fw-bold h4 text-primary">${subtotal}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary w-100 btn-lg rounded-pill shadow-sm">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;