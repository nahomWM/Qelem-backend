import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const CourseSidebar = ({ term, setTerm, course, onSelect, selected }) => {
  const [openTopic, setOpenTopic] = useState(null); // For expanding topics

  const selected_term = course.terms.find((t) => t.term === term);

  return (
    <div className="course-sidebar bg-light vh-100 p-3 border-end">
      {/* Header with dropdown */}
      <div className="d-flex gap-4 pb-4 border-bottom mb-3">
        <h5 className="mt-2">{selected_term?.title || "Select a Term"}</h5>

        <div className="dropdown">
          <button
            className="btn btn-success dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {term}
          </button>

          <ul className="dropdown-menu">
            {course.terms.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => setTerm(t.term)}
                  className={`dropdown-item ${t.term === term ? "active" : ""}`}
                  type="button"
                >
                  {t.term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Topics list */}
      <ul className="list-unstyled">
        {selected_term?.topics?.map((topic) => (
          <li key={topic.id} className="mb-2">
            <button
              className={`btn border-0 w-100 d-flex justify-content-between align-items-center topic-btn ${
                openTopic === topic.id ? "active" : ""
              }`}
              onClick={() =>
                setOpenTopic(openTopic === topic.id ? null : topic.id)
              }
            >
              {topic.title}
              <i
                className={`bi ${
                  openTopic === topic.id ? "bi-chevron-up" : "bi-chevron-down"
                }`}
              ></i>
            </button>

            {/* Subtopics */}
            {openTopic === topic.id && (
              <ul className="list-unstyled ms-3 mt-2 subtopics">
                {topic.subTopics.map((sub) => (
                  <li key={sub.id} className="mb-1">
                    <a
                      href="#"
                      onClick={() => onSelect(sub)}
                      className={`text-decoration-none subtopic-link ${
                        selected?.id === sub.id ? "active" : ""
                      }`}
                    >
                      {sub.subTitle}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseSidebar;
