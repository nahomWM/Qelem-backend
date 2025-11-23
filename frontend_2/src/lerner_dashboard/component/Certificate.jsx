import React from 'react'

const Certificate = ({filtered}) => {
  return (
    <div>
        {filtered.length > 0 ? (
            filtered.map(cert => (
            <div key={cert.cert_id} className="col-12 mb-3">
                <div className="card h-100">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                    <div>
                        <h5 className="card-title mb-1">{cert.title}</h5>
                        <div className="text-muted small mb-2">{cert.cert_id}</div>
                    </div>
                    </div>

                    {cert.issued ? (
                    <div className="row align-items-center">
                        <div className="col-12 col-md-8">
                        <div className="text-muted small mb-2">
                            Issued on {new Date(cert.issueDate).toLocaleDateString()}
                        </div>
                        <div className="text-success">{cert.message}</div>
                        </div>
                        <div className="col-12 col-md-4 d-flex justify-content-md-end gap-2">
                        <a
                            href={cert.verificationUrl || '#'}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline-secondary btn-sm"
                        >
                            <i className="bi bi-shield-check me-1"></i>Verify
                        </a>
                        <button className="btn btn-primary btn-sm">
                            <i className="bi bi-download me-1"></i>Download
                        </button>
                        </div>
                    </div>
                    ) : (
                    <div className="text-warning small">Pending issuance</div>
                    )}
                </div>
                </div>
            </div>
            ))
        ) : (
            <div className="col-12">
            <div className="card">
                <div className="card-body text-center text-muted">
                No certificates found.
                </div>
            </div>
            </div>
        )}
    </div>
  )
}

export default Certificate
