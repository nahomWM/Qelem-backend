import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  BookOpen,
  Library,
  BarChart2,
  Award,
  User,
  CreditCard,
  LogOut,
  Users,
  Layers,
  MessageCircle,
  CalendarDays,
  Settings,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const DashboardSidebar = ({ role, collapsed, setCollapsed, showSidebar, setShowSidebar, handleLogout }) => {
  const location = useLocation();
    const { theme } = useTheme();

  const menuItems = {
    student: [
    { label: "Home", path: "/dashboard/student", icon: <Home size={20} /> },
    { label: "Enrolled Courses", path: "/dashboard/student/enrolled-courses", icon: <BookOpen size={20} /> },
    { label: "Projects", path: "/dashboard/student/project", icon: <Library size={20} /> },
    { label: "Progress", path: "/dashboard/student/progress", icon: <BarChart2 size={20} /> },
    { label: "Certification", path: "/dashboard/student/certification", icon: <Award size={20} /> },
    { label: "Profile", path: "/dashboard/student/profile", icon: <User size={20} /> },
    { label: "Payment", path: "/dashboard/student/payment", icon: <CreditCard size={20} /> },
    ],

    instructor: [
      { label: "Dashboard", path: "/dashboard/instructor", icon: <Home size={20} /> },
      { label: "My Courses", path: "/dashboard/instructor/my-courses", icon: <Library size={20} /> },
      { label: "Assignments", path: "/dashboard/instructor/upload-courses", icon: <Layers size={20} /> },
      { label: "Students", path: "/dashboard/instructor/manage-students", icon: <Users size={20} /> },
      { label: "Profile", path: "/dashboard/instructor/profile", icon: <User size={20} /> },
    ],
    admin: [
      { label: "Dashboard", path: "/dashboard/admin", icon: <Home size={20} /> },
      { label: "Manage Users", path: "/dashboard/admin/manage-users", icon: <Users size={20} /> },
      { label: "Manage Courses", path: "/dashboard/admin/manage-courses", icon: <Library size={20} /> },
      { label: "Manage Testimonies", path: "/dashboard/admin/manage-testimonials", icon: <MessageCircle size={20} /> },
      { label: "Manage Events", path: "/dashboard/admin/events", icon: <CalendarDays size={20} /> },
      { label: "Transactions", path: "/dashboard/admin/transactions", icon: <CreditCard size={20} /> },
      { label: "Settings", path: "/dashboard/admin/settings", icon: <Settings size={20} /> },
      { label: "Profile", path: "/dashboard/admin/profile", icon: <User size={20} /> },
    ],
  };
  const width = collapsed ? "w-20" : "w-64";

  return (
    <>
      {/* MOBILE Overlay */}
      {showSidebar && (
        <div
          onClick={() => setShowSidebar(false)}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full  shadow-md flex flex-col z-40
          transition-all duration-300 ${width}
          ${showSidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
          style={{
              backgroundColor: theme.colors.nav_bg,
           
            }}
      >
        {/* Collapse Button */}
        <button
          className="hidden md:flex justify-end p-3"
          onClick={() => setCollapsed(!collapsed)}
        >
          <span className="text-gray-600">{collapsed ? "→" : "←"}</span>
        </button>

        {/* MENU */}
        <nav className="mt-20 md:mt-10 flex-1">
          {menuItems[role].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-[#0b4e4e]/10 transition
                ${location.pathname === item.path ? "bg-[#0b4e4e] text-white" : ""}
              `}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </aside>
    </>
  );
};

export default DashboardSidebar;
