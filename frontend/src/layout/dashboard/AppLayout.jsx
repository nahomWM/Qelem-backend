import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import { SidebarProvider, useSidebar } from "../../context/SidebarContext";
import { useUser } from "../../context/UserContext";

const LayoutContent = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const { user, logoutUser } = useUser();
  const role = user?.role;
  return (
    <div className="min-h-screen xl:flex">
      <div>
        <AppSidebar role={role} handleLogout={logoutUser} />
        <Backdrop />
      </div>

      <div className={`flex-1 transition-all duration-300 ease-in-out
        ${isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"}
        ${isMobileOpen ? "ml-0" : ""}`} >
          
        <AppHeader user={user} handleLogout={logoutUser}/>
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;
