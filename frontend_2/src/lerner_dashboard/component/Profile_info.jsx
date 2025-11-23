import React, { useState } from 'react'

const Profile_info = ({user, setUser}) => {

    // Bio Editing
      const [isEditingBio, setIsEditingBio] = useState(false);
      const [newBio, setNewBio] = useState(user.bio);
    
      const handleSaveBio = () => {
        setUser({ ...user, bio: newBio });
        setIsEditingBio(false);
      };
    
      // Photo Upload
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
    <div>
       {/* Profile Info */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="me-3 position-relative">
                  {user.photo ? (
                    <img src={user.photo} alt="Profile" className="rounded-circle"
                      style={{ width: '150px', height: '150px', objectFit: 'cover' , border: "1px solid green"}}
                    />
                  ) : (
                    <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center" style={{ width: '150px', height: '150px' }}>
                      <span
                        className="text-white fw-bold"
                        style={{ fontSize: '3rem' }}
                      >
                        {user.first_name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </span>
                    </div>
                  )}

                  {/* Upload button */}
                  <label className="position-absolute bottom-0 end-0 bg-white rounded-circle p-2 border" style={{ cursor: 'pointer' }}>
                    <i className="bi bi-camera-fill text-success"></i>
                    <input type="file"accept="image/*" onChange={handlePhotoChange} hidden />
                   </label>

                </div>
                <div>
                  <h2 className="h4 mb-1">{user.first_name} {user.last_name}</h2>
                 
                  <div className="text-muted small">
                     <i className="bi bi-person me-1"></i>
                    {user.role}
                    <span className="mx-2">·</span>
                    <i className="bi bi-envelope me-1"></i>
                    {user.email}
                    
                    
                    <span className="mx-2">·</span>
                    <i className="bi bi-geo-alt me-1"></i>
                    {user.location}
                  </div>
                </div>
              </div>

              <hr className="my-4" />

              {/* About Section */}
              <div>
                <h3 className="h6 text-uppercase text-muted mb-3">About</h3>
                {isEditingBio ? (
                  <div>
                    <textarea className="form-control mb-2" rows="3" value={newBio} onChange={(e) => setNewBio(e.target.value)} />
                    <button className="btn btn-sm btn-primary me-2" onClick={handleSaveBio}>
                      Save
                    </button>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => {
                        setIsEditingBio(false);
                        setNewBio(user.bio);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="d-flex justify-content-between">
                    <p className="mb-0" style={{ maxWidth: '60ch' }}>
                      {user.bio}
                    </p>
                    <button className="btn btn-sm btn-outline-secondary ms-3"
                      onClick={() => setIsEditingBio(true)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
    </div>
  )
}

export default Profile_info
