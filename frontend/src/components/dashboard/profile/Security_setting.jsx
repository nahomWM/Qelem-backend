import React, { useState } from "react";

const Security_setting = ({ user, setUser }) => {
  // Password Change
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handlePasswordChange = () => {
    setPasswordError("");
    setPasswordSuccess(false);

    if (currentPassword !== user.password) {
      setPasswordError("❌ Current password is incorrect.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("❌ New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("❌ New password and confirm password do not match.");
      return;
    }

    // ✅ success
    setUser({ ...user, password: newPassword });
    setPasswordSuccess(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordForm(false);

    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-xl shadow p-5 my-4">
      <h5 className="text-gray-600 font-semibold mb-3">Security</h5>

      {/* Success Alert */}
      {passwordSuccess && (
        <div className="bg-green-100 text-green-700 p-2 rounded mb-3 text-sm">
          ✅ Password changed successfully!
        </div>
      )}

      <div className="flex flex-col gap-3">
        {!showPasswordForm ? (
          <button
            className="px-4 py-2 border border-blue-500 text-blue-600 rounded hover:bg-blue-50"
            onClick={() => setShowPasswordForm(true)}
          >
            <i className="bi bi-key me-1"></i> Change Password
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <input
              type="password"
              className="border rounded p-2"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <input
              type="password"
              className="border rounded p-2"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              className="border rounded p-2"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {passwordError && (
              <div className="text-red-600 text-sm">{passwordError}</div>
            )}

            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handlePasswordChange}
              >
                Save
              </button>
              <button
                className="px-4 py-2 border rounded hover:bg-gray-100"
                onClick={() => setShowPasswordForm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

       
      </div>
    </div>
  );
};

export default Security_setting;
