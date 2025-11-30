import React, { useState, useEffect } from "react";
import { ChevronDownIcon, ChevronUpIcon, ChevronRightIcon, ChevronLeftIcon } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const CourseSidebar = ({ course, activeTerm, setActiveTerm, onSelectTopic, selectedTopic }) => {
  const [openTopic, setOpenTopic] = useState(null);
  const [termDropdownOpen, setTermDropdownOpen] = useState(false);
  const { theme } = useTheme();

  if (!course) return null;

  // Ensure first topic subtopic is selected when the topic opens
  useEffect(() => {
    if (openTopic !== null) {
      const topic = activeTerm.topics.find((t) => t.id === openTopic);
      if (topic && topic.subTopics.length > 0 && !selectedTopic) {
        onSelectTopic(topic.subTopics[0]);
      }
    }
  }, [openTopic, activeTerm, selectedTopic, onSelectTopic]);

  return (
    <div
      className="shadow-md p-4 h-screen flex flex-col bg-white"
      style={{ backgroundColor: theme?.colors?.nav_bg || "white" }}
    >
      {/* Header: Title + Term selector */}
      <div className="flex justify-between items-center mb-4 mt-4">
        <h2 className="text-xl font-bold text-[#0b4e4e]">{activeTerm?.title}</h2>

        {/* Custom Term Dropdown */}
        <div className="relative">
          <button
            onClick={() => setTermDropdownOpen(!termDropdownOpen)}
            className="flex items-center justify-between px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 transition font-semibold text-sm"
          >
            {activeTerm?.term || "Select Term"}
            {termDropdownOpen ? (
              <ChevronUpIcon className="w-4 h-4 ml-1" />
            ) : (
              <ChevronDownIcon className="w-4 h-4 ml-1" />
            )}
          </button>

          {termDropdownOpen && (
            <div className="absolute right-0 mt-1 w-40 bg-white border rounded-md shadow-lg z-50">
              {course.terms.map((term) => (
                <button
                  key={term.id}
                  onClick={() => {
                    setActiveTerm(term);
                    setOpenTopic(term.topics[0]?.id || null); // first topic open by default
                    onSelectTopic(term.topics[0]?.subTopics[0] || null); // first subtopic selected
                    setTermDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 hover:bg-gray-100 transition ${
                    activeTerm?.id === term.id ? "bg-[#d0e9f5] font-semibold" : ""
                  }`}
                >
                  {term.term}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Topics */}
      <div className="flex-grow overflow-y-auto mt-2">
        {activeTerm?.topics.map((topic) => (
          <div key={topic.id} className="mb-2">
            {/* Main topic button */}
            
              <button
                onClick={() => {
                  const newOpen = openTopic === topic.id ? null : topic.id;
                  setOpenTopic(newOpen);
                  if (newOpen && topic.subTopics.length > 0) {
                    onSelectTopic(topic.subTopics[0]);
                  }
                }}
                className={`w-full flex justify-between items-center px-3 py-2 rounded-md font-semibold transition ${
                  selectedTopic?.title === topic.title
                    ? "bg-[#cce7f0] text-[#0b4e4e]"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {topic.title}
                {openTopic === topic.id ? (
                  <ChevronDownIcon className="w-4 h-4" />
                ) : (
                  <ChevronRightIcon className="w-4 h-4" />
                )}
              </button>

            {/* Subtopics */}
            {openTopic === topic.id && (
              <div className="mt-2 ml-4">
                {topic.subTopics.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => onSelectTopic(sub)}
                    className={`w-full text-left px-3 py-1 rounded-md transition hover:bg-gray-200 ${
                      selectedTopic?.subTitle === sub.subTitle ? "bg-[#b3e0f2] text-[#0b4e4e] font-medium" : ""
                    }`}
                  >
                    {sub.subTitle}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseSidebar;
