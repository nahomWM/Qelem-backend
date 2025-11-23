import React from 'react';

const CourseTable = ({ courses, loading, startEdit, deleteCourse }) => {
  if (loading) {
    return (
      <div className="text-center text-muted my-4">
        Loading courses...
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="text-center text-muted my-4">
        No courses available
      </div>
    );
  }

  return (
    <div className="row g-4 mt-3">
      {courses.map((course) => (
        <div className="col-md-4" key={course._id || course.id}>
          <div className="card h-100 shadow-sm">
            {course.image && (
              <img
                src={course.image}
                className="card-img-top"
                alt={course.title}
                style={{ height: '180px', objectFit: 'cover' }}
              />
            )}
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{course.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">{course.type}</h6>
              <p className="card-text flex-grow-1">{course.description}</p>
              <p className="text-muted mb-2">Duration: {course.duration}</p>
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => startEdit(course)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteCourse(course._id || course.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseTable;
