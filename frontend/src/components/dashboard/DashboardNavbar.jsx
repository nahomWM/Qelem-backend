import React, { useState } from "react";
import { Menu, Bell, MessageCircle, PlusCircle, Settings } from "lucide-react";
import { assets } from "../../assets/assets";
import { useTheme } from "../../context/ThemeContext";
import { Link } from "react-router-dom";

const DashboardNavbar = ({ user, role, setShowSidebar, handleLogout }) => {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  if (!user || !role) return null; // Prevent crash if user not loaded

  const initials = `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`;

  // ROLE-BASED ACTION BUTTONS
  const roleActions = {
    student: [
      { icon: <Bell size={22} />, onClick: () => {} },
      { icon: <MessageCircle size={22} />, onClick: () => {} },
    ],
    instructor: [
      { icon: <PlusCircle size={22} />, onClick: () => {} },
      { icon: <Bell size={22} />, onClick: () => {} },
    ],
    admin: [
      { icon: <Settings size={22} />, onClick: () => {} },
      { icon: <Bell size={22} />, onClick: () => {} },
    ],
  };

  const actions = roleActions[role] || []; // fallback empty array

  return (
    <nav className="fixed top-0 left-0 right-0  shadow-md h-16 px-4 flex items-center justify-between z-40"
    style={{ backgroundColor: theme.colors.nav_bg,}}
    >
      
      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setShowSidebar(true)}>
        <Menu size={28} className="text-[#0b4e4e]" />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3">
        {/* <img src={assets.logo} alt="logo" className="w-10 h-10 rounded-full" /> */}
        {/* <h2 className="hidden md:block font-semibold text-xl text-[#0b4e4e]">Qelem Tech</h2> */}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-5">
        {actions.map((a, i) => (
          <button key={i} onClick={a.onClick} className="text-gray-700 hover:text-[#0b4e4e]">
            {a.icon}
          </button>
        ))}

        {/* Profile */}
        <div className="relative">
          <button
            className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center"
            onClick={() => setOpen(!open)}
          >
            {user.profile?.photo ? (
              <img src={user.profile.photo} alt="profile" className="w-full h-full rounded-full" />
            ) : (
              <span className="font-bold text-gray-700">{initials}</span>
            )}
          </button>

          {open && (
            <div className="absolute right-0 mt-3 bg-white shadow-md rounded-md w-40 p-2">
              <Link to={`/dashboard/${role}/profile`}>
              <button className="block w-full text-left px-3 py-2 hover:bg-gray-100">
                View Profile
              </button>
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
