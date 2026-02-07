import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useSidebar } from "../../context/SidebarContext";

import {
  Award,
  BarChart,
  Book,
  BoxIcon,
  Calendar,
  ChevronDownCircle,
  CreditCard,
  DotSquare,
  Grid,
  Library,
  List,
  LogOut,
  Package2,
  PieChart,
  PlugIcon,
  Table,
  User,
  Wallet,
 
} from "lucide-react";

// Role-based dynamic menu
const roleNavItems = {
  student: [
    { icon: <Grid />, name: "Dashboard", path: "/dashboard/student" },
    { icon: <Book />, name: "My Courses", path: "/dashboard/student/enrolled-courses" },
    { icon: <Library />, name: "Projects", path: "/dashboard/student/project" },
    { icon: <BarChart />, name: "Progress", path: "/dashboard/student/progress" },
    { icon: <Award />, name: "Certification", path: "/dashboard/student/certification" },
    { icon: <User />, name: "Profile", path: "/dashboard/student/profile" },
    { icon: <CreditCard />, name: "Payment", path: "/dashboard/student/payment" },
  ],
  instructor: [
    { icon: <Grid />, name: "Dashboard", path: "/dashboard/instructor" },
    { icon: <Table />, name: "Courses", path: "/dashboard/instructor/courses" },
    { icon: <List />, name: "Assignments", path: "/dashboard/instructor/assignments" },
    { icon: <User />, name: "Profile", path: "/dashboard/instructor/profile" },
  ],
  admin: [
    { icon: <Grid />, name: "Dashboard", path: "/dashboard/admin" },
    { icon: <User />, name: "Manage Users",  subItems: [{ name: "Student", path: "/dashboard/admin/manage-students", pro: false },{name: "Instructor", path: "/dashboard/admin/manage-instructors", pro: false}] },

    { icon: <Table />, name: "Manage Courses", path: "/dashboard/admin/manage-courses" },
    { icon: <Wallet />, name: "Transaction", path: "/dashboard/admin/transaction" },
    { icon: <User />, name: "Manage Contents",  subItems: [{ name: "Testimonials", path: "/dashboard/admin/manage-testimonials", pro: false },{name: "Events", path: "/dashboard/admin/manage-events", pro: false},{name: "FAQ", path: "/dashboard/admin/manage-faq", pro: false},{name: "Contacts", path: "/dashboard/admin/manage-contact", pro: false}] },
    { icon: <PieChart />, name: "Reports", path: "/dashboard/admin/reports" },
    { icon: <User />, name: "Profile", path: "/dashboard/admin/profile" },

  ],
};

const AppSidebar = ({ role ,handleLogout}) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();

  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [subMenuHeight, setSubMenuHeight] = useState({});
  const subMenuRefs = useRef({});

  const isActive = useCallback(
    (path) => location.pathname === path,
    [location.pathname]
  );

  const handleSubmenuToggle = (index, menuType) => {
    setOpenSubmenu((prev) =>
      prev && prev.type === menuType && prev.index === index ? null : { type: menuType, index }
    );
  };

  const renderMenuItems = (items, menuType) => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size  ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownCircle
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "max-h-40 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >

              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      {subItem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  // Use the dynamic menu based on role
  const navItems = roleNavItems[role] || [];
  const othersItems = []; // keep empty or add other role-based sections if needed

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <img
                className="dark:hidden"
                src="/full_logo.png"
                alt="Logoh"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/logo.png"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/logo.png"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? "Menu" : <DotSquare className="size-6" />}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
            {othersItems.length > 0 && (
              <div>
                <h2
                  className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                    !isExpanded && !isHovered
                      ? "lg:justify-center"
                      : "justify-start"
                  }`}
                >
                  {isExpanded || isHovered || isMobileOpen ? "Others" : <DotSquare />}
                </h2>
                {renderMenuItems(othersItems, "others")}
              </div>
            )}
          </div>


          {/* LOGOUT */}
            <div className="mt-auto">
              <hr className="my-4" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-4 px-4 py-3 text-red-600 hover:bg-red-50 transition"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>

        </nav>
     
      </div>
    </aside>
  );
};

export default AppSidebar;
