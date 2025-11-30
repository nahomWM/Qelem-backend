import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "../context/UserContext";

const RoleRoute = ({ allowedRoles, children }) => {
  const { user } = useUser();

  // 1️⃣ If user is not loaded yet, maybe from localStorage
  if (!user) return <Navigate to="/login" replace />;

  // 2️⃣ If user role is not allowed
  if (!allowedRoles.includes(user.role)) return <Navigate to="/login" replace />;

  // 3️⃣ If allowed, render children
  return children ? children : <Outlet />;
};

export default RoleRoute;




// //------------ work when backend finished --------------

// import React from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import { useUser } from "../context/UserContext";

// const RoleRoute = ({ allowedRoles }) => {
//   const { user } = useUser();

//   // ✅ Real backend-ready check: token must exist and role must match
//   const token = localStorage.getItem("token");

//   if (!user || !token) {
//     return <Navigate to="/login" replace />;
//   }

//   if (!allowedRoles.includes(user.role)) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// };

// export default RoleRoute;
