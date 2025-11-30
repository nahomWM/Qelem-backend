import { Camera, PenIcon } from "lucide-react";
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";

const Profile_info = ({ user, setUser }) => {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [newBio, setNewBio] = useState(user.bio);
   const { theme } = useTheme();

  const handleSaveBio = () => {
    setUser({ ...user, bio: newBio });
    setIsEditingBio(false);
  };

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

  return (
    <div className="bg-white rounded-xl shadow p-6">
      {/* Profile Top */}
      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* Profile Photo */}
        <div className="relative">
          {user.photo ? (
            <img
              src={user.photo}
              alt="Profile"
              className="w-36 h-36 rounded-full object-cover border border-green-600"
            />
          ) : (
            <div className="w-36 h-36 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-white font-bold text-4xl">
                {user.first_name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            </div>
          )}

          {/* Upload Button */}
          <label className="absolute bottom-1 right-1 bg-white cursor-pointer rounded-full p-2 shadow border">
            <Camera color="green" />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              hidden
            />
          </label>
        </div>

        {/* Info */}
        <div>
          <h2 className="text-xl font-bold">
            {user.first_name} {user.last_name}
          </h2>

          <div className="text-gray-500 text-sm mt-1 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1">
              <i className="bi bi-person"></i> {user.role}
            </span>

            <span className="flex items-center gap-1">
              <i className="bi bi-envelope"></i> {user.email}
            </span>

            <span className="flex items-center gap-1">
              <i className="bi bi-geo-alt"></i> {user.location}
            </span>
          </div>
        </div>
      </div>

      <div className="my-6 border-t"></div>

      {/* About Section */}
      <div>
        <h3 className="text-gray-500 uppercase text-xs font-semibold mb-3">
          About
        </h3>

        {isEditingBio ? (
          <div>
            <textarea
              className="w-full border rounded-lg p-2 mb-2"
              rows="3"
              value={newBio}
              onChange={(e) => setNewBio(e.target.value)}
            />

            <button
              className="px-4 py-1  text-white text-sm rounded mr-2"
              onClick={handleSaveBio}
              style={{
                  backgroundColor: theme.colors.primary,
                  color: theme.colors.contrast,
                }}
            >
              Save
            </button>

            <button
              className="px-4 py-1 border text-sm rounded"
              onClick={() => {
                setIsEditingBio(false);
                setNewBio(user.bio);
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-start">
            <p className="max-w-[60ch]">{user.bio}</p>

            <button
              className="ml-3 p-2 cursor-pointer border rounded hover:bg-gray-100"
              onClick={() => setIsEditingBio(true)}
            >
              <PenIcon color="green"  size={14}/>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile_info;
