import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { PenIcon } from "lucide-react";

const ProfileSkills = ({ user, setUser }) => {
  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [skills, setSkills] = useState(user.skills || []);

  const { theme } = useTheme();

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
    <div className="bg-white rounded-xl shadow p-5 my-4">
      <h3 className="text-gray-500 uppercase text-xs font-semibold mb-3">
        Skills
      </h3>

      {isEditingSkills ? (
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="text"
              className="border rounded-lg p-2 flex-1"
              placeholder="Add a skill"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
            />
            <button
              className="px-4 py-1  rounded"
              onClick={handleAddSkill}
               style={{
                  backgroundColor: theme.colors.primary,
                  color: theme.colors.contrast,
                }}
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.length > 0 ? (
              skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-500 text-white px-2 py-1 rounded-full flex items-center gap-1 text-sm"
                >
                  {skill}
                  <button
                    className="text-white text-xs font-bold"
                    onClick={() => handleRemoveSkill(index)}
                  >
                    ×
                  </button>
                </span>
              ))
            ) : (
              <p className="text-gray-400">No skills added</p>
            )}
          </div>

          <div className="flex gap-2 mt-2">
            <button
              className="px-4 py-1] rounded"
              onClick={handleSaveSkills}
              style={{
                  backgroundColor: theme.colors.primary,
                  color: theme.colors.contrast,
                }}
            >
              Save
            </button>
            <button
              className="px-4 py-1 border rounded"
              onClick={() => {
                setIsEditingSkills(false);
                setSkills(user.skills || []);
                setNewSkill("");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center flex-wrap gap-2">
          <div className="flex flex-wrap gap-2">
            {user.skills && user.skills.length > 0 ? (
              user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-300 text-gray-800 px-2 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-gray-400">No skills added</p>
            )}
          </div>

          <button
            className="px-2 py-2 border rounded hover:bg-gray-100"
            onClick={() => setIsEditingSkills(true)}
          >
           <PenIcon color="green"  size={14}/>

          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileSkills;
