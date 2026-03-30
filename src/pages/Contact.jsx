import React from 'react';

const Contact = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 bg-white p-5 shadow-sm rounded-4">
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <form>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control rounded-pill" placeholder="Enter your name" />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control rounded-pill" placeholder="name@example.com" />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control rounded-4" rows="4" placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100 rounded-pill">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;