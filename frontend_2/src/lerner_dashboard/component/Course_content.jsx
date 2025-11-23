import React from "react";

const Course_content = ({ selected, setSelected, subTopics }) => {
  if (!selected)
    return (
      <p className="text-center text-muted mt-5 fs-5">
        Select a topic to view details
      </p>
    );

  const currentIndex = subTopics.findIndex((s) => s.id === selected.id);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelected(subTopics[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < subTopics.length - 1) {
      setSelected(subTopics[currentIndex + 1]);
    }
  };

  // ✅ Convert any YouTube URL to embeddable format
  const convertToEmbedUrl = (url) => {
    if (!url) return "";

    try {
      const parsedUrl = new URL(url);

      // Normal watch URL: youtube.com/watch?v=...
      if (parsedUrl.hostname.includes("youtube.com")) {
        const v = parsedUrl.searchParams.get("v");
        if (v) return `https://www.youtube.com/embed/${v}`;
        // Shorts: youtube.com/shorts/...
        if (parsedUrl.pathname.startsWith("/shorts/")) {
          const videoId = parsedUrl.pathname.split("/")[2];
          return `https://www.youtube.com/embed/${videoId}`;
        }
      }

      // Short link: youtu.be/...
      if (parsedUrl.hostname === "youtu.be") {
        const videoId = parsedUrl.pathname.slice(1);
        return `https://www.youtube.com/embed/${videoId}`;
      }

      // fallback: return original URL
      return url;
    } catch (err) {
      console.error("Invalid URL", err);
      return url;
    }
  };

  const vidurl = convertToEmbedUrl(selected.vedioUrl);

  return (
    <div className="course_content">
      <div className="card shadow-lg">
        <div className="card-body">
          {/* Subtitle */}
          <h5 className="text-success mb-2">{selected.subTitle}</h5>

          {/* Header */}
          <p className="card-title mb-4">{selected.headerContent}</p>

          {/* Video */}
          {vidurl && (
            <div className="mb-4">
              <div
                className="ratio"
                style={{ aspectRatio: "16/9", maxWidth: "800px", margin: "0 auto" }}
              >
                <iframe
                  src={vidurl}
                  title={selected.subTitle}
                  allowFullScreen
                  className="rounded w-100 h-100"
                ></iframe>
              </div>
            </div>
          )}

          {/* Content */}
          <p className="card-text mb-4">{selected.content}</p>

          {/* Navigation Buttons */}
          <div className="d-flex justify-content-between">
            <button
              className="btn btn-success px-4"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              Previous
            </button>
            <button
              className="btn btn-success px-4"
              onClick={handleNext}
              disabled={currentIndex === subTopics.length - 1}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course_content;
