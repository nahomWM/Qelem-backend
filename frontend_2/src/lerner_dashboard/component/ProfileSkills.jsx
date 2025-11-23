import React, { useState } from "react";

const ProfileSkills = ({ user, setUser }) => {
  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [skills, setSkills] = useState(user.skills || []);

  const handleAddSkill = () => {
    if (newSkill.trim() !== "") {
      const updatedSkills = [...skills, newSkill.trim()];
      setSkills(updatedSkills);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const handleSaveSkills = () => {
    setUser({ ...user, skills });
    setIsEditingSkills(false);
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h3 className="h6 text-uppercase text-muted mb-3">Skills</h3>

        {isEditingSkills ? (
          <div>
            <div className="d-flex mb-2">
              <input
                type="text"
                className="form-control me-2"
                placeholder="Add a skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <button className="btn btn-success" onClick={handleAddSkill}>
                Add
              </button>
            </div>

            <div className="mb-3">
              {skills.length > 0 ? (
                skills.map((skill, index) => (
                  <span
                    key={index}
                    className="badge bg-primary me-2 mb-2"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {skill}
                    <i
                      className="bi bi-x ms-1"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleRemoveSkill(index)}
                    ></i>
                  </span>
                ))
              ) : (
                <p className="text-muted">No skills added</p>
              )}
            </div>

            <button
              className="btn btn-sm btn-primary me-2"
              onClick={handleSaveSkills}
            >
              Save
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => {
                setIsEditingSkills(false);
                setSkills(user.skills || []);
                setNewSkill("");
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {user.skills && user.skills.length > 0 ? (
                user.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="badge bg-secondary me-2 mb-2"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-muted mb-0">No skills added</p>
              )}
            </div>
            <button
              className="btn btn-sm btn-outline-secondary ms-3"
              onClick={() => setIsEditingSkills(true)}
            >
              <i className="bi bi-pencil"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSkills;
