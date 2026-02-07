import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { List, X } from "lucide-react";


import { assets } from "../../../assets/assets.js";
import { useTheme } from "../../../context/ThemeContext.jsx";


const Navbar = () => {
  const { theme } = useTheme();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Event", path: "/event" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className=" fixed top-4 left-0 right-0 z-50 mx-auto w-[95%] rounded-2xl shadow-lg opacity-90"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="flex items-center justify-between px-5 py-3">
        {/*  Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.logo} alt="Logo" className="w-10 h-10" />
          <span
            className="text-xl font-semibold"
            style={{ color: theme.colors.heading2 }}
          >
          Qelem Tech
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="font-medium transition-all hover:opacity-80"
              style={{
                color:
                  location.pathname === item.path
                    ? theme.colors.primary
                    : theme.colors.nav_text,
              }}
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/login" target="blank"
            className="hover:scale-105 px-10 py-2 rounded-full font-semibold transition-all"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.contrast,
            }}
          >
            Login
          </Link>

          
        </nav>

        {/*  Mobile Toggle Button */}
        <button
          className="md:hidden"
          onClick={toggleMobileMenu}
          style={{ color: theme.colors.heading }}
        >
          {isMobileOpen ? <X size={28} /> : <List size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div
          className="md:hidden rounded-b-2xl shadow-lg px-6 py-5 space-y-4"
          style={{ backgroundColor: theme.colors.background }}
        >
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className="block font-medium"
              style={{
                color:
                  location.pathname === item.path
                    ? theme.colors.primary
                    : theme.colors.text,
              }}
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/login" target="blank"
            onClick={() => setIsMobileOpen(false)}
            className="block text-center px-10 py-2 rounded-lg font-semibold"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.contrast,
            }}
          >
            Login
          </Link>

          
        </div>
      )}
    </header>
  );
};

export default Navbar;
