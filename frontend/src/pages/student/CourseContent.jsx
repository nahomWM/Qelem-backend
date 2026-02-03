import React from "react";

const CourseContent = ({ topic, termTopics = [], onSelectTopic }) => {
  if (!topic) return <div className="p-4">Select a topic to view content</div>;

  // Flatten all subtopics in the term for navigation
  const allSubTopics = termTopics.flatMap((t) => t.subTopics || []);
  const currentIndex = allSubTopics.findIndex((sub) => sub.subTitle === topic.subTitle);

  const goPrevious = () => {
    if (currentIndex > 0) {
      onSelectTopic(allSubTopics[currentIndex - 1]);
    }
  };

  const goNext = () => {
    if (currentIndex < allSubTopics.length - 1) {
      onSelectTopic(allSubTopics[currentIndex + 1]);
    }
  };

  return (
    <div className="sm:px-6 sm:mt-0 mt-10 flex flex-col">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-2 text-[#0b4e4e]">{topic.subTitle}</h2>

      {/* Header content */}
      {topic.headerContent && (
        <p className="mb-4 text-gray-700">{topic.headerContent}</p>
      )}

      {/* Video */}
      {topic.videoUrl && (
        <div className="mb-4">
          <iframe
            width="100%"
            height="400"
            src={topic.videoUrl.replace("watch?v=", "embed/")}
            title={topic.subTitle}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-md shadow-md"
          ></iframe>
        </div>
      )}

      {/* Content */}
      {topic.content && topic.content.length > 0 && (
        <ul className="list-disc ml-5 space-y-2 text-gray-700">
          {topic.content.map((line, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: line }} />
          ))}
        </ul>
      )}

      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={goPrevious}
          disabled={currentIndex === 0}
          className={`px-4 py-2 rounded-md font-semibold transition ${
            currentIndex === 0
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-[#0b4e4e] text-white hover:bg-[#0a3d3d]"
          }`}
        >
          Previous
        </button>

        <button
          onClick={goNext}
          disabled={currentIndex === allSubTopics.length - 1}
          className={`px-4 py-2 rounded-md font-semibold transition ${
            currentIndex === allSubTopics.length - 1
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-[#0b4e4e] text-white hover:bg-[#0a3d3d]"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CourseContent;
