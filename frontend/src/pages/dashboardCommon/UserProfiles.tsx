import PageBreadcrumb from "../../components/dashboard/common/PageBreadCrumb";
import UserMetaCard from "../../components/dashboard/common/UserProfile/UserMetaCard";
import UserInfoCard from "../../components/dashboard/common/UserProfile/UserInfoCard";
import PageMeta from "../../components/dashboard/common/PageMeta";
import { useState } from "react";


export default function UserProfiles() {

  // Controlled user state
  const [user, setUser] = useState({
    first_name: "Abebe",
    last_name: "Kebede",
    email: "abebekebede@gmail.com",
    phone: "+09 363 398 46",
    role: "Admin",
    location: "Addis Ababa, Ethiopia",
    photo: null,
    bio: "Team Manager",
    linkedin: "url",
    github: "url",
  });
    return (
      <>
       
        <PageBreadcrumb pageTitle="Profile" />
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
          <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
            Profile
          </h3>
          <div className="space-y-6">
            <UserMetaCard user={user} setUser={() => {}}/>
            <UserInfoCard user={user} setUser={() => {}}/>
          
          </div>
        </div>
      </>
    );
  }
