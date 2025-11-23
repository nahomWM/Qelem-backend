import React, { useState } from 'react'

const Security_setting = ({user, setUser}) => {
      // Password Change
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handlePasswordChange = () => {
    setPasswordError('');
    setPasswordSuccess(false);

    if (currentPassword !== user.password) {
      setPasswordError('❌ Current password is incorrect.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('❌ New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('❌ New password and confirm password do not match.');
      return;
    }

    // ✅ success
    setUser({ ...user, password: newPassword });
    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordForm(false);

    // Auto hide alert after 3 sec
    setTimeout(() => setPasswordSuccess(false), 3000);
  };
  return (
    <div>
           
          {/* Security */}
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Security</h5>

              {/* ✅ Success Alert */}
              {passwordSuccess && (
                <div className="alert alert-success py-2 small">
                  ✅ Password changed successfully!
                </div>
              )}

              <div className="d-grid gap-2">
                {!showPasswordForm ? (
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => setShowPasswordForm(true)}
                  >
                    <i className="bi bi-key me-1"></i>
                    Change Password
                  </button>
                ) : (
                  <div>
                    <input
                      type="password"
                      className="form-control mb-2"
                      placeholder="Current Password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <input
                      type="password"
                      className="form-control mb-2"
                      placeholder="New Password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <input
                      type="password"
                      className="form-control mb-2"
                      placeholder="Confirm New Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    {passwordError && (
                      <div className="text-danger small mb-2">{passwordError}</div>
                    )}
                    <div className="d-flex">
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={handlePasswordChange}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setShowPasswordForm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                 <button className="btn btn-outline-danger btn-sm">
                    <i className="bi bi-box-arrow-right me-1"></i>
                    Logout
                </button>
                
              </div>
            </div>
          </div>
    </div>
  )
}

export default Security_setting
