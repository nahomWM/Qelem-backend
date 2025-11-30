import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import { useUser } from "../context/UserContext";

const DashboardLayout = () => {
  const { user, logoutUser } = useUser();
  const role = user?.role;

  const [collapsed, setCollapsed] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  if (!user) return null; // prevent crash if user undefined

  return (
    <div className="flex">
      <DashboardSidebar
        role={role}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
        handleLogout={logoutUser}
      />

      <div className="flex-1 ml-0 md:ml-64 transition-all duration-300">
        <DashboardNavbar
          user={user}
          role={role}
          setShowSidebar={setShowSidebar}
          handleLogout={logoutUser}
        />

        <main className="pt-20 px-4">
          <Outlet /> {/* This is where child pages (student, instructor, admin) render */}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
