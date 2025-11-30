// src/pages/student/Project.jsx
import React, { useState, useMemo } from "react";
import { useUser } from "../../context/UserContext";
import { courses } from "../../assets/data/courseContent.js";

const Project = () => {
  const { user } = useUser();
  const enrolledCourses = user?.applied_courses || [];
  const [searchQuery, setSearchQuery] = useState("");
  const [submittingProject, setSubmittingProject] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  if (!user) {
    return (
      <div className="text-center mt-20 text-red-600">
        Student data not found
      </div>
    );
  }

  // Aggregate projects from enrolled courses using course ID
  const allProjects = enrolledCourses.flatMap((enrolled) => {
    const courseData = courses.find(
      (c) => String(c.id) === String(enrolled.id)
    );
    if (!courseData) return [];
    return courseData.projects.map((project) => ({
      ...project,
      course_id: courseData.id,
      course_name: courseData.name,
    }));
  });

  // Remove duplicates by id + term
  const uniqueProjects = allProjects.filter(
    (project, index, self) =>
      index === self.findIndex(
        (p) => p.id === project.id && p.term === project.term
      )
  );

  // Filter projects based on search query
  const filteredProjects = useMemo(() => {
    return uniqueProjects.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.term.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [uniqueProjects, searchQuery]);

  // Group projects by course name
  const projectsByCourse = useMemo(() => {
    const grouped = {};
    filteredProjects.forEach((project) => {
      if (!grouped[project.course_name]) grouped[project.course_name] = [];
      grouped[project.course_name].push(project);
    });
    return grouped;
  }, [filteredProjects]);

  const statusToBadge = (status) => {
    if (status === "completed")
      return (
        <span className="text-green-600 font-semibold text-sm">Completed</span>
      );
    if (status === "in_progress")
      return (
        <span className="text-blue-600 font-semibold text-sm">In Progress</span>
      );
    return <span className="text-gray-500 font-semibold text-sm">Planned</span>;
  };

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleFinalSubmit = (projectId) => {
    if (!selectedFile) {
      alert("Please select a file before submitting.");
      return;
    }
    alert(`File "${selectedFile.name}" submitted for project ID: ${projectId}`);
    // TODO: send file to backend
    setSubmittingProject(null);
    setSelectedFile(null);
  };

  return (
    <div className="space-y-6">
      {/* Header / Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#0b4e4e]">Your Projects</h1>
        <input
          type="text"
          placeholder="Search projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded px-2 py-1 text-sm md:w-64"
        />
      </div>

      {/* Projects grouped by course */}
      {Object.keys(projectsByCourse).length === 0 ? (
        <p className="text-gray-500">No projects found.</p>
      ) : (
        Object.entries(projectsByCourse).map(([courseName, projects]) => (
          <div key={courseName} className="space-y-4">
            <h2 className="text-xl font-semibold text-[#0b4e4e]">{courseName}</h2>
            <hr />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={`${project.id}-${project.term}`}
                  className="bg-white p-5 rounded-xl shadow-md flex flex-col"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-lg">{project.name}</h3>
                    {statusToBadge(project.status)}
                  </div>

                  <p className="text-gray-600 mb-3">{project.description}</p>

                  <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                    <div>Term: {project.term}</div>
                    <div>
                      Deadline: {new Date(project.deadline).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Buttons / File Submit */}
                  {submittingProject === project.id ? (
                    <div className="flex flex-col gap-2">
                      <input
                        type="file"
                        onChange={handleFileChange}
                        className="border rounded px-2 py-1"
                      />
                      <button
                        onClick={() => handleFinalSubmit(project.id)}
                        className="bg-[#0b4e4e] text-white px-3 py-1 rounded hover:bg-[#094040]"
                      >
                        Submit File
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSubmittingProject(project.id)}
                      className="bg-[#0b4e4e] text-white px-3 py-1 rounded hover:bg-[#094040]"
                    >
                      Submit Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Project;
