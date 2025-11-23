import React from 'react'

const OverAllProgress = ({student}) => {
  return (

    <div className="card mb-4 p-2" style={{backgroundColor: "#d9ebe4d6"}}>
        <div className="card-body " >
            <h4 className="card-title">Overall Progress</h4>
            <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="text-muted">Learning Progress</span>
            <span className="fw-bold ">{student.overall_progress}%</span>
            </div>
            <div className="progress" style={{ height: '10px' }}>
            <div 
                className="progress-bar bg-success" 
                style={{ width: `${student.overall_progress}%` }}
                role="progressbar"
                aria-valuenow={student.overall_progress}
                aria-valuemin="0"
                aria-valuemax="100"
            ></div>
            </div>
        </div>
    </div>
 
  )
}

export default OverAllProgress
