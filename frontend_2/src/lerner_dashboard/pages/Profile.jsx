import React, { useState } from 'react';
import Profile_info from '../component/Profile_info';
import Security_setting from '../component/Security_setting';
import ProfileLinks from '../component/ProfileLinks';
import ProfileSkills from '../component/ProfileSkills';

const Profile = ({student}) => {
  const [user, setUser] = useState({
    role: student.role,
    first_name: student.first_name,
    last_name: student.last_name,
    email: student.email_address,
    location: student.location,
    bio: student.profile.bio,
    joinedAt: student.registration_date,
    photo: student.profile.photo,
    password: student.password, // fake password (demo only)
    linkdin: student.profile.linkdin,
    github: student.profile.github,
    skills: student.profile.skills,
  });

  


  return (
    <div className="container-fluid bg-light min-vh-100 p-3">
      <div className="row">
        {/* LEFT COLUMN */}
        <div className="col-12 col-xl-8">
         <Profile_info user={user} setUser={setUser} />
         <ProfileSkills user={user} setUser={setUser}/>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-12 col-xl-4">
          <ProfileLinks user={user} setUser={setUser} />
           <Security_setting user={user} setUser={setUser}/>
           
        </div>
         
      </div>
    </div>
  );
};

export default Profile;
