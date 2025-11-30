import React, { useState, useMemo } from "react";
import { useUser } from "../../context/UserContext";

const Progress = () => {
  const { user } = useUser();
  const studentData = user; // Already includes applied_courses with term data
  const appliedCourses = studentData?.applied_courses || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourseIndex, setExpandedCourseIndex] = useState(null);

  if (!studentData) {
    return (
      <div className="text-center mt-20 text-red-600">
        Student data not found
      </div>
    );
  }

  // Filter courses
  const filteredCourses = useMemo(() => {
    return appliedCourses.filter((course) =>
      course.course_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [appliedCourses, searchQuery]);

  // Navigate next / prev courses
  const goNext = () => {
    if (expandedCourseIndex === null) return;
    setExpandedCourseIndex(
      expandedCourseIndex < filteredCourses.length - 1
        ? expandedCourseIndex + 1
        : 0
    );
  };

  console.log("hi", studentData)

  const goPrev = () => {
    if (expandedCourseIndex === null) return;
    setExpandedCourseIndex(
      expandedCourseIndex > 0
        ? expandedCourseIndex - 1
        : filteredCourses.length - 1
    );
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-[#0b4e4e]">Your Progress</h1>
        <input
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/3 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
        />
      </div>

      {filteredCourses.length === 0 ? (
        <p className="text-gray-500">No courses found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => {
            const isExpanded = expandedCourseIndex === index;

            return (
              <div
                key={course.id}
                className="bg-white p-5 rounded-xl shadow-md flex flex-col"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-semibold text-lg">{course.course_name}</h2>
                  <button
                    onClick={() =>
                      setExpandedCourseIndex(isExpanded ? null : index)
                    }
                    className="text-sm text-[#0b4e4e] font-semibold hover:underline"
                  >
                    {isExpanded ? "Hide Details" : "View Details"}
                  </button>
                </div>

                {/* Overall course progress */}
                <div className="mt-2 bg-gray-200 w-full h-2 rounded-lg overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#0b4e4e]"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Overall Progress: {course.progress}%
                </p>

                {isExpanded && (
                  <div className="mt-3 border-t border-gray-200 pt-3 space-y-3">
                    {course.terms.map((term) => (
                      <div key={term.id}>
                        <h3 className="font-semibold">{term.term} - {term.title}</h3>
                        <div className="mt-1 bg-gray-200 w-full h-2 rounded-lg overflow-hidden">
                          <div
                            className="h-full bg-[#0b4e4e]"
                            style={{ width: `${term.progress}%` }}
                          />
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          Term Progress: {term.progress}%
                        </p>
                        <ul className="list-disc list-inside text-gray-700">
                          {term.topics.map((topic) => (
                            <li key={topic.id}>
                              {topic.title} -{" "}
                              {topic.completed ? (
                                <span className="text-green-600">Completed</span>
                              ) : (
                                <span className="text-red-600">Pending</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div className="flex justify-between mt-4">
                      <button
                        onClick={goPrev}
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        Previous
                      </button>
                      <button
                        onClick={goNext}
                        className="px-3 py-1 bg-[#0b4e4e] text-white rounded hover:bg-[#094040]"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Progress;
