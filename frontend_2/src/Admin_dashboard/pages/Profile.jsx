import React, { useState } from 'react';
import Profile_info from '../component/Profile_info';
import Security_setting from '../component/Security_setting';


const Profile = ({admin}) => {
  const [user, setUser] = useState({
    role: admin.role,
    first_name: admin.first_name,
    last_name: admin.last_name,
    email: admin.email_address,
    location: admin.location,
    photo: admin.profile.photo,
    password: admin.password, // fake password (demo only)
    
  });

  


  return (
    <div className="container-fluid bg-light min-vh-100 p-3">
      <div className="row">
        {/* LEFT COLUMN */}
        <div className="col-12 col-xl-8">
         <Profile_info user={user} setUser={setUser} />
   
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-12 col-xl-4">
        
           <Security_setting user={user} setUser={setUser}/>
           
        </div>
         
      </div>
    </div>
  );
};

export default Profile;
