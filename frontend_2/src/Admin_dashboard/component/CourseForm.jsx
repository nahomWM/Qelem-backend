import React from 'react';

const CourseForm = ({ formData, handleChange, handleSubmit, isEditing, resetForm }) => {
  return (
    <div className="card mb-4">
      <div className="card-body">
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-4">
            <label className="form-label">Type</label>
            <input
              type="text"
              className="form-control"
              name="type"
              value={formData.type}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Image URL</label>
            <input
              type="text"
              className="form-control"
              name="image"
              value={formData.image}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Duration</label>
            <input
              type="text"
              className="form-control"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-12 d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {isEditing ? 'Update' : 'Add'}
            </button>
            {isEditing && (
              <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseForm;
