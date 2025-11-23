import React from 'react'

const Verify_certificate = () => {
  return (
    <div>
      <div className="card">
        <div className="card-body">
            <h5 className="card-title">Verification</h5>
            <div className="input-group mb-2">
            <span className="input-group-text"><i className="bi bi-upc-scan"></i></span>
            <input
                type="text"
                className="form-control"
                placeholder="Enter certificate ID (e.g., CERT-001)"
            />
            </div>
            <button className="btn btn-outline-secondary btn-sm w-100">Verify Certificate</button>
            <div className="text-muted small mt-2">
            <i className="bi bi-shield-lock me-1"></i>Verification is secure and instant.
            </div>
        </div>
        </div>
    </div>
  )
}

export default Verify_certificate
