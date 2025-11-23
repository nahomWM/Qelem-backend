import React from 'react'

const Search = ({setSearchQuery, searchQuery, title, placeholder}) => {
  return (
    <div>
       <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="card-title mb-0">{title}</h3>
            <div className="input-group" style={{ width: '300px' }}>
                <input  
                type="text"
                className="form-control"
                placeholder={placeholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-outline-success" type="button">
                <i className="bi bi-search"></i>
                </button>
            </div>
        </div>
    </div>
  )
}

export default Search
