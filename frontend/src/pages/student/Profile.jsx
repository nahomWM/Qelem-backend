import React from "react";
import { useUser } from "../../context/UserContext";

import ProfileLinks from "../../components/dashboard/profile/ProfileLinks";
import Security_setting from "../../components/dashboard/profile/Security_setting";
import Profile_info from "../../components/dashboard/profile/Profile_info";
import ProfileSkills from "../../components/dashboard/profile/ProfileSkills";

const Profile = () => {
  const { studentData, user } = useUser();

  // Wait for user data to load
  if (!user || !studentData) return <div>Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow p-4">
            <Profile_info user={studentData} setUser={() => {}} />
          </div>

          <div className="bg-white rounded-xl shadow p-4">
            <ProfileLinks user={studentData} setUser={() => {}} />
          </div>
           <div className="bg-white rounded-xl shadow p-4">
            <ProfileSkills user={studentData} setUser={() => {}} />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-4">
          

          <div className="bg-white rounded-xl shadow p-4">
            <Security_setting user={user} setUser={() => {}} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
