import React from 'react';

const Checkout = () => {
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h3 className="fw-bold mb-4">Checkout Details</h3>
            <form>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-control rounded-pill" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-control rounded-pill" required />
                </div>
                <div className="col-12">
                  <label className="form-label">Shipping Address</label>
                  <input type="text" className="form-control rounded-pill" placeholder="1234 Main St" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control rounded-pill" value="Minia" readOnly />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Payment Method</label>
                  <select className="form-select rounded-pill">
                    <option>Cash on Delivery</option>
                    <option>Credit Card (Coming Soon)</option>
                  </select>
                </div>
              </div>
              <hr className="my-4" />
              <button className="btn btn-success w-100 btn-lg rounded-pill shadow-sm" type="submit">
                Place Order Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;