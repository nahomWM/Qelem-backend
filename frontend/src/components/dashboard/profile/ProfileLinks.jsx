import { PenIcon } from "lucide-react";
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
    <div className="bg-white rounded-xl shadow p-5 my-4">
      <h3 className="text-gray-500 uppercase text-xs font-semibold mb-3">
        Social Links
      </h3>

      {isEditingLinks ? (
        <div className="flex flex-col gap-2">
          <input
            type="url"
            className="border rounded-lg p-2 w-full"
            placeholder="GitHub Link"
            value={newGithub}
            onChange={(e) => setNewGithub(e.target.value)}
          />
          <input
            type="url"
            className="border rounded-lg p-2 w-full"
            placeholder="LinkedIn Link"
            value={newLinkedin}
            onChange={(e) => setNewLinkedin(e.target.value)}
          />
          <div className="flex gap-2 mt-2">
            <button
              className="px-4 py-1 bg-green-600 text-white text-sm rounded"
              onClick={handleSaveLinks}
            >
              Save
            </button>
            <button
              className="px-4 py-1 border rounded text-sm"
              onClick={() => {
                setIsEditingLinks(false);
                setNewGithub(user.github || "");
                setNewLinkedin(user.linkedin || "");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <p className="text-gray-700 flex items-center gap-2">
              <i className="bi bi-github"></i>
              {user.github ? (
                <a
                  href={user.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {user.github}
                </a>
              ) : (
                "No GitHub added"
              )}
            </p>
            <p className="text-gray-700 flex items-center gap-2">
              <i className="bi bi-linkedin"></i>
              {user.linkedin ? (
                <a
                  href={user.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {user.linkedin}
                </a>
              ) : (
                "No LinkedIn added"
              )}
            </p>
          </div>

          <button
            className="p-2 border rounded hover:bg-gray-100"
            onClick={() => setIsEditingLinks(true)}
          >
          <PenIcon color="green"  size={14}/>

          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileLinks;
