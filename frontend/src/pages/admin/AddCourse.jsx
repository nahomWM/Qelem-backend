import React, { useState } from "react";

import DropzoneComponent from "../../components/dashboard/common/form/form-elements/DropZone";

const AddCourse = () => {
  const [course, setCourse] = useState({
    title: "",
    category: "",
    fullDescription: "",
    price: "",
    level: "",
    duration: "",
    image: null,
    instructorId: "",
    terms: [],
  });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const addTerm = () => {
    setCourse({
      ...course,
      terms: [
        ...course.terms,
        { termNumber: course.terms.length + 1, name: "", lessons: [] },
      ],
    });
  };

  const addLesson = (termIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons.push({
      title: "",
      order: updatedTerms[termIndex].lessons.length + 1,
      materials: [],
      quizzes: [],
      projects: [],
      lessonText: [], // Initialize lessonText
    });
    setCourse({ ...course, terms: updatedTerms });
  };

  const addMaterial = (termIndex, lessonIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons[lessonIndex].materials.push({
      type: "video",
      title: "",
      url: "",
    });
    setCourse({ ...course, terms: updatedTerms });
  };

  const addQuiz = (termIndex, lessonIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons[lessonIndex].quizzes.push({
      title: "",
      questions: [{ question: "", options: ["", "", "", ""], answer: "" }],
    });
    setCourse({ ...course, terms: updatedTerms });
  };

  const addProject = (termIndex, lessonIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons[lessonIndex].projects.push({
      title: "",
      description: "",
      files: [],
    });
    setCourse({ ...course, terms: updatedTerms });
  };

  const addLessonText = (termIndex, lessonIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons[lessonIndex].lessonText.push({ text: "" });
    setCourse({ ...course, terms: updatedTerms });
  };

  const addQuestion = (termIndex, lessonIndex, quizIndex) => {
    const updatedTerms = [...course.terms];
    updatedTerms[termIndex].lessons[lessonIndex].quizzes[quizIndex].questions.push({
      question: "",
      options: ["", "", "", ""],
      answer: "",
    });
    setCourse({ ...course, terms: updatedTerms });
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold  mb-4"> Add Course</h1>

      {/* Course Info */}
      <div className="space-y-2 border-b pb-4">
        <DropzoneComponent />
        <input
          type="text"
          placeholder="Course Title"
          className="border p-2 w-full rounded"
          value={course.title}
          onChange={(e) => setCourse({ ...course, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          className="border p-2 w-full rounded"
          value={course.category}
          onChange={(e) => setCourse({ ...course, category: e.target.value })}
        />
        <textarea
          placeholder="Full Description"
          className="border p-2 w-full rounded"
          value={course.fullDescription}
          onChange={(e) => setCourse({ ...course, fullDescription: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full rounded"
          value={course.price}
          onChange={(e) => setCourse({ ...course, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Level (Beginner/Intermediate/Advanced)"
          className="border p-2 w-full rounded"
          value={course.level}
          onChange={(e) => setCourse({ ...course, level: e.target.value })}
        />
        <input
          type="number"
          placeholder="Duration in months"
          className="border p-2 w-full rounded"
          value={course.duration}
          onChange={(e) => setCourse({ ...course, duration: e.target.value })}
        />
        <input
          type="text"
          placeholder="Instructor ID"
          className="border p-2 w-full rounded"
          value={course.instructorId}
          onChange={(e) => setCourse({ ...course, instructorId: e.target.value })}
        />
      </div>

      {/* Terms Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Terms</h2>
        {course.terms.map((term, tIndex) => (
          <div key={tIndex} className="border p-4 rounded space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-medium">Term {term.termNumber}</h3>
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded"
                onClick={() => addLesson(tIndex)}
              >
                Add Lesson
              </button>
            </div>

            <input
              type="text"
              className="border p-2 rounded"
              placeholder="Term Name"
              value={term.name}
              onChange={(e) => {
                const updatedTerms = [...course.terms];
                updatedTerms[tIndex].name = e.target.value;
                setCourse({ ...course, terms: updatedTerms });
              }}
            />

            {/* Lessons */}
            {term.lessons.map((lesson, lIndex) => (
              <div key={lIndex} className="border p-3 rounded ml-4 space-y-3 bg-gray-50">
                <input
                  type="text"
                  placeholder="Lesson Title"
                  className="border p-1 w-full rounded"
                  value={lesson.title}
                  onChange={(e) => {
                    const updatedTerms = [...course.terms];
                    updatedTerms[tIndex].lessons[lIndex].title = e.target.value;
                    setCourse({ ...course, terms: updatedTerms });
                  }}
                />

                {/* Materials */}
                {lesson.materials.map((material, mIndex) => (
                  <div key={mIndex} className="ml-4 space-y-1">
                    <select
                      className="border p-1 rounded mr-2"
                      value={material.type}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].materials[mIndex].type = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    >
                      <option value="video">Video</option>
                      <option value="pdf">PDF</option>
                      <option value="link">Link</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Material Title"
                      className="border p-1 rounded mr-2"
                      value={material.title}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].materials[mIndex].title = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />
                    <input
                      type="text"
                      placeholder="URL"
                      className="border p-1 rounded"
                      value={material.url}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].materials[mIndex].url = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />
                  </div>
                ))}
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded ml-4"
                  onClick={() => addMaterial(tIndex, lIndex)}
                >
                  Add Material
                </button>

                {/* Quizzes */}
                {lesson.quizzes.map((quiz, qIndex) => (
                  <div key={qIndex} className="ml-4 border p-2 rounded space-y-2 bg-white">
                    <input
                      type="text"
                      placeholder="Quiz Title"
                      className="border p-1 w-full rounded"
                      value={quiz.title}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].quizzes[qIndex].title = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />

                    {quiz.questions.map((q, quesIndex) => (
                      <div key={quesIndex} className="ml-4 space-y-1">
                        <input
                          type="text"
                          placeholder="Question"
                          className="border p-1 w-full rounded"
                          value={q.question}
                          onChange={(e) => {
                            const updatedTerms = [...course.terms];
                            updatedTerms[tIndex].lessons[lIndex].quizzes[qIndex].questions[quesIndex].question = e.target.value;
                            setCourse({ ...course, terms: updatedTerms });
                          }}
                        />
                        {q.options.map((opt, optIndex) => (
                          <input
                            key={optIndex}
                            type="text"
                            placeholder={`Option ${optIndex + 1}`}
                            className="border p-1 w-full rounded"
                            value={opt}
                            onChange={(e) => {
                              const updatedTerms = [...course.terms];
                              updatedTerms[tIndex].lessons[lIndex].quizzes[qIndex].questions[quesIndex].options[optIndex] = e.target.value;
                              setCourse({ ...course, terms: updatedTerms });
                            }}
                          />
                        ))}
                        <input
                          type="text"
                          placeholder="Correct Answer"
                          className="border p-1 w-full rounded"
                          value={q.answer}
                          onChange={(e) => {
                            const updatedTerms = [...course.terms];
                            updatedTerms[tIndex].lessons[lIndex].quizzes[qIndex].questions[quesIndex].answer = e.target.value;
                            setCourse({ ...course, terms: updatedTerms });
                          }}
                        />
                      </div>
                    ))}
                    <button
                      className="bg-yellow-500 text-white px-2 py-1 rounded ml-4"
                      onClick={() => addQuestion(tIndex, lIndex, qIndex)}
                    >
                      Add Question
                    </button>
                  </div>
                ))}
                <button
                  className="bg-yellow-600 text-white px-2 py-1 rounded ml-4"
                  onClick={() => addQuiz(tIndex, lIndex)}
                >
                  Add Quiz
                </button>

                {/* Projects */}
                {lesson.projects.map((proj, pIndex) => (
                  <div key={pIndex} className="ml-4 border p-2 rounded space-y-1 bg-gray-100">
                    <input
                      type="text"
                      placeholder="Project Title"
                      className="border p-1 w-full rounded"
                      value={proj.title}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].projects[pIndex].title = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />
                    <textarea
                      placeholder="Project Description"
                      className="border p-1 w-full rounded"
                      value={proj.description}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].projects[pIndex].description = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />
                  </div>
                ))}
                <button
                  className="bg-purple-500 text-white px-2 py-1 rounded ml-4"
                  onClick={() => addProject(tIndex, lIndex)}
                >
                  Add Project
                </button>

                {/* Lesson Text */}
                {lesson.lessonText.map((textItem, textIndex) => (
                  <div key={textIndex} className="ml-4 border p-2 rounded space-y-1 bg-gray-200">
                    <textarea
                      placeholder="Lesson Text"
                      className="border p-1 w-full rounded"
                      value={textItem.text}
                      onChange={(e) => {
                        const updatedTerms = [...course.terms];
                        updatedTerms[tIndex].lessons[lIndex].lessonText[textIndex].text = e.target.value;
                        setCourse({ ...course, terms: updatedTerms });
                      }}
                    />
                  </div>
                ))}
                <button
                  className="bg-gray-500 text-white px-2 py-1 rounded ml-4"
                  onClick={() => addLessonText(tIndex, lIndex)}
                >
                  Add Lesson Text
                </button>

              </div>
            ))}
          </div>
        ))}
        <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={addTerm}>
          Add Term
        </button>
      </div>

      {/* Preview JSON Section */}
      <div className="mt-6 border-t pt-4">
        <h2 className="text-2xl font-semibold mb-2">Preview JSON</h2>
        <pre className="bg-gray-900 text-white p-4 rounded max-h-96 overflow-auto">
          {JSON.stringify(course, null, 2)}
        </pre>
      </div>
    </div>
  );
}


export default AddCourse;