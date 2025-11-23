import React, { useState } from 'react';

const Payment = ({student}) => {
 
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [coupon, setCoupon] = useState('');
  
  




  const plans = [
    { id: 'one month', name: 'One Month', price: 100, interval: 'mo', features: ['pay for one month '] },
    { id: 'All month', name: 'All Month', price: 300, interval: 'mo', features: ['Pay for all month once'] },
    ];

  const subtotal = plans.find(p => p.id === selectedPlan)?.price || 0;
  const discount = coupon.trim().toUpperCase() === 'LEARN10' ? Math.min(10, subtotal) : 0;
  const tax = Math.round(subtotal * 0.08 * 100) / 100; // 8% example tax
  const total = Math.max(0, Math.round((subtotal - discount + tax) * 100) / 100);

  const handleCardChange = (field, value) => {
    setCard(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder: integrate with your payment provider (Stripe, etc.)
    alert('Payment submitted (demo).');
  };

  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="row">
        <div className="col-12">
          <div className="bg-white shadow-sm p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center">
              <h1 className="h3 mb-0 text-success">Payment</h1>
              <div className="text-muted small">Secure checkout <i className="bi bi-shield-lock-fill text-success ms-1"></i></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-xl-8">
          <div className="card mb-4">
            <div className="card-body">
              <h3 className="card-title mb-3">Choose Plan</h3>
              <div className="row g-3">
                {plans.map(plan => (
                  <div key={plan.id} className="col-12 col-md-4">
                    <button
                      type="button"
                      className={`w-100 text-start btn ${selectedPlan === plan.id ? 'btn-success' : 'btn-outline-success'}`}
                      onClick={() => setSelectedPlan(plan.id)}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-semibold">{plan.name}</div>
                          <div className="small opacity-75">{plan.features[0]}</div>
                        </div>
                        <div className="fw-bold">{plan.price} Birr</div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <h3 className="card-title mb-3">Payment Method</h3>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <p>Chapa payment method </p>
                  
                 
                  <div className="col-12">
                    
                    <label className="form-label">Coupon</label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        placeholder="Enter code (e.g., LEARN10)"
                      />
                      <button type="button" className="btn btn-outline-secondary">Apply</button>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end mt-4">
                  <button type="submit" className="btn btn-success">
                    <i className="bi bi-lock-fill me-1"></i>
                    Pay ${total.toFixed(2)}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <h3 className="card-title mb-3">Billing History</h3>
              <div className="table-responsive">
                <table className="table table-sm align-middle">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Plan</th>
                      <th>Status</th>
                      <th className="text-end">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2024-01-01</td>
                      <td>{plans.id}</td>
                      <td><span className="badge bg-success">Paid</span></td>
                      <td className="text-end">$19.00</td>
                    </tr>
                    <tr>
                      <td>2023-12-01</td>
                      <td>Pro</td>
                      <td><span className="badge bg-success">Paid</span></td>
                      <td className="text-end">$19.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Plan</span>
                <span className="fw-semibold text-capitalize">{selectedPlan}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{subtotal.toFixed(2)} Birr</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Discount</span>
                <span className="text-success">-{discount.toFixed(2)} Birr</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>{tax.toFixed(2)} Birr</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span className="fw-bold">Total</span>
                <span className="fw-bold">{total.toFixed(2)} Birr</span>
              </div>
              <div className="text-muted small mt-2"><i className="bi bi-shield-lock me-1"></i>Payments are securely processed.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;


