import React, { useState } from "react";

const ProfileLinks = ({ user, setUser }) => {
  const [isEditingLinks, setIsEditingLinks] = useState(false);
  const [newGithub, setNewGithub] = useState(user.github || "");
  const [newLinkedin, setNewLinkedin] = useState(user.linkedin || "");

  const handleSaveLinks = () => {
    setUser({ ...user, github: newGithub, linkedin: newLinkedin });
    setIsEditingLinks(false);
  };

  return (
    <div className="card my-4">
      <div className="card-body">
        <h3 className="h6 text-uppercase text-muted mb-3">Social Links</h3>

        {isEditingLinks ? (
          <div>
            <input
              type="url"
              className="form-control mb-2"
              placeholder="GitHub Link"
              value={newGithub}
              onChange={(e) => setNewGithub(e.target.value)}
            />
            <input
              type="url"
              className="form-control mb-2"
              placeholder="LinkedIn Link"
              value={newLinkedin}
              onChange={(e) => setNewLinkedin(e.target.value)}
            />
            <button
              className="btn btn-sm btn-primary me-2"
              onClick={handleSaveLinks}
            >
              Save
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => {
                setIsEditingLinks(false);
                setNewGithub(user.github || "");
                setNewLinkedin(user.linkedin || "");
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="mb-1">
                <i className="bi bi-github me-1"></i>
                {user.github ? (
                  <a href={user.github} target="_blank" rel="noreferrer">
                    {user.github}
                  </a>
                ) : (
                  "No GitHub added"
                )}
              </p>
              <p className="mb-0">
                <i className="bi bi-linkedin me-1"></i>
                {user.linkedin ? (
                  <a href={user.linkedin} target="_blank" rel="noreferrer">
                    {user.linkedin}
                  </a>
                ) : (
                  "No LinkedIn added"
                )}
              </p>
            </div>
            <button
              className="btn btn-sm btn-outline-secondary ms-3"
              onClick={() => setIsEditingLinks(true)}
            >
              <i className="bi bi-pencil"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileLinks;
