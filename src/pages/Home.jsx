import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <header className="hero-section text-center py-5 mb-5 shadow-sm" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=1500')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        color: 'white',
        borderRadius: '0 0 50px 50px'}}>
        <div className="container text-center py-5">
          <h1 className="display-4 fw-bold text-white">Welcome to <span className="text-primary">PetCare Pro</span></h1>
          <p className="lead text-white mb-4">Your one-stop shop for premium pet nutrition and toys.</p>
          <Link to="/products" className="btn btn-primary btn-lg rounded-pill px-5 shadow">Shop Now</Link>
        </div>
      </header>
      
      <div className="container mb-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <i className="fas fa-truck fa-3x text-primary mb-3"></i>
              <h4>Fast Delivery</h4>
              <p className="text-muted">Same day delivery for all local orders.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <i className="fas fa-heart fa-3x text-danger mb-3"></i>
              <h4>Top Quality</h4>
              <p className="text-muted">Only the best brands for your furry friends.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <i className="fas fa-headset fa-3x text-success mb-3"></i>
              <h4>24/7 Support</h4>
              <p className="text-muted">Our experts are here to help you anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;