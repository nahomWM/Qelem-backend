import React, { useMemo, useState } from 'react';
import Search from '../component/Search';
import { courses } from "../assets/courseContent";

const Project = ({ student }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittingProject, setSubmittingProject] = useState(null); // track current project
  const [selectedFile, setSelectedFile] = useState(null);

  // Aggregate projects from all applied courses
  const allProjects = student.applied_courses.flatMap(appliedCourse => {
    const courseProjects = courses[appliedCourse.course_name]?.projects || [];
    return courseProjects.map(project => ({
      ...project,
      course_name: appliedCourse.course_name
    }));
  });

  // Remove duplicates by id + term
  const uniqueProjects = allProjects.filter((project, index, self) =>
    index === self.findIndex(p => p.id === project.id && p.term === project.term)
  );

  // Filter projects based on search query
  const filteredProjects = useMemo(() => {
    return uniqueProjects.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.term.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [uniqueProjects, searchQuery]);

  // Group projects by course
  const projectsByCourse = filteredProjects.reduce((acc, project) => {
    if (!acc[project.course_name]) acc[project.course_name] = [];
    acc[project.course_name].push(project);
    return acc;
  }, {});

  const statusToBadge = (status) => {
    if (status === 'completed') return <span className="badge bg-success">Completed</span>;
    if (status === 'in_progress') return <span className="badge bg-primary">In Progress</span>;
    return <span className="badge bg-secondary">Planned</span>;
  };

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleFinalSubmit = (projectId) => {
    if (!selectedFile) {
      alert("Please select a file before submitting.");
      return;
    }
    alert(`File "${selectedFile.name}" submitted for project ID: ${projectId}`);
    // TODO: send file to backend here
    setSubmittingProject(null);
    setSelectedFile(null);
  };

  return (
    <div className="container-fluid bg-light min-vh-100">
      {/* Search Bar */}
      <div className="row">
        <div className="col-12">
          <div className="card mb-4">
            <div className="card-body">
              <div className="pt-2">
                <Search
                  placeholder="Search for projects ..."
                  title="Projects"
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects grouped by course */}
      {Object.entries(projectsByCourse).map(([courseName, courseProjects]) => (
        <div key={courseName} className="mb-5">
          {/* Course Title */}
          <h4 className="mb-3">{courseName}</h4>
          <hr />

          <div className="row">
            {courseProjects.map(project => (
              <div key={`${project.id}-${project.term}`} className="col-12 col-md-6 col-xl-4 mb-3">
                <div className="card h-100">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">{project.name}</h5>
                      {statusToBadge(project.status)}
                    </div>
                    <p className="text-muted small flex-grow-1">{project.description}</p>

                    <div className="d-flex justify-content-between align-items-center small text-muted mb-3">
                      <div>
                        <i className="bi bi-book me-1"></i>
                        {project.term}
                      </div>
                      <div className="text-danger">
                        <i className="bi bi-clock-history me-1"></i>
                        Deadline: {new Date(project.deadline).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {project.skills.map((t, i) => (
                        <span key={i} className="badge bg-light text-dark border">{t}</span>
                      ))}
                    </div>

                    {/* Buttons / File Submit */}
                    <div className="d-flex flex-column gap-2">
                      <button className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-eye me-1"></i>Details
                      </button>

                      {submittingProject === project.id ? (
                        <div className="d-flex flex-column gap-2">
                          <input type="file" onChange={handleFileChange} className="form-control form-control-sm" />
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleFinalSubmit(project.id)}
                          >
                            Submit File
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => setSubmittingProject(project.id)}
                        >
                          <i className="bi bi-play-fill me-1"></i>Submit Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {filteredProjects.length === 0 && (
        <div className="col-12">
          <div className="card">
            <div className="card-body text-center text-muted">
              No projects match your filters.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project;
