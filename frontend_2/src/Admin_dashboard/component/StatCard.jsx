import React from 'react'

const StatCard = ({ title, value, icon }) => {
  return (
       <div className="col-md-3 mb-3">
          <div className="card h-100">
            <div className="card-body d-flex align-items-center justify-content-between">
              <div>
                <div className="text-muted">{title}</div>
                <div className="h3 mb-0">{value}</div>
              </div>
              <i className={`bi ${icon} text-success fs-2`}></i>
            </div>
          </div>
        </div>
      )
}

export default StatCard
