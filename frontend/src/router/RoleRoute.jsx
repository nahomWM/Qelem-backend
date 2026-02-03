import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/UserContext";

const RoleRoute = ({ allowedRoles, children }) => {
  const { user, loading } = useUser();

  // ⏳ WAIT until auth state is hydrated
  if (loading) {
    return <div className="p-6">Checking permissions...</div>;
  }

  // 🔐 Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🚫 Role not allowed
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // ✅ Allowed
  return children ? children : <Outlet />;
};

export default RoleRoute;
