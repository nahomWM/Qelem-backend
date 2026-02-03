import React from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import RoleRoute from "./RoleRoute";
import DashboardLayout from "../layout/DashboardLayout";

// Pages imports
import LandingPage from "../pages/landing/LandingPage";
import Home from "../pages/landing/Home";
import About from "../pages/landing/About";
import Courses from "../pages/landing/Courses";
import Contact from "../pages/landing/Contact";
import Event from "../pages/landing/Event";
import CourseDetail from "../pages/landing/CourseDetail";
import Registration from "../pages/landing/Registration";
import RegisterSuccess from "../components/landing/RegisterSuccess";
import Login from "../pages/auth/Login";
import NotFound from "../pages/NotFound";

// Student Pages
import StudentDashboard from "../pages/student/StudentDashboard";
import EnrolledCourses from "../pages/student/EnrolledCourses";
import Course from "../pages/student/Course";
import Project from "../pages/student/Project";
import Progress from "../pages/student/Progress";
import Certification from "../pages/student/Certification";
import Payment from "../pages/student/Payment";
import Profile from "../pages/student/Profile";

// Instructor Pages
import InstructorDashboard from "../pages/instructor/InstructorDashboard";
import ManageStudents from "../pages/instructor/ManageStudents";
import UploadCourses from "../pages/instructor/UploadCourses";
import MyCourses from "../pages/instructor/MyCourses";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageCourses from "../pages/admin/ManageCourses";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageTestimonials from "../pages/admin/ManageTestimonials";
import { useUser } from "../context/UserContext";
import CourseContent from "../pages/student/CourseContent";
import AdminProfile from "../pages/admin/AdminProfile";
import ManageEvents from "../pages/admin/ManageEvents";
import Transactions from "../pages/admin/Transactions";
import Students from "../pages/instructor/Students";
import AssignmentReview from "../pages/instructor/AssignmentReview";
import AddCourse from "../pages/admin/AddCourse";
import AppLayout from "../layout/dashboard/AppLayout";
import UserProfiles from "../pages/dashboardCommon/UserProfiles";
import Notification from "../pages/admin/Notification";
import Transaction from "../pages/admin/Transactions";
import ManageInstructors from "../pages/admin/ManageInstructors";
import AdminManageStudents from "../pages/admin/AdminManageStudents";
import AdminDataLayout from "../layout/dashboard/AdminDataLayout";

const AppRouter = () => {
   const { user, logoutUser } = useUser();
  const routes = [
    // Public Routes
    {
      path: "/",
      element: <LandingPage />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        { path: "courses", element: <Courses /> },
        { path: "coursedetail/:id", element: <CourseDetail /> },
        { path: "contact", element: <Contact /> },
        { path: "event", element: <Event /> },
        { path: "register/:id", element: <Registration /> },
        { path: "registersuccess", element: <RegisterSuccess /> },
      ],
    },
    { path: "/login", element: <Login /> },

    // Protected Dashboard Routes
{
  path: "/dashboard/*",
  element: (
    <RoleRoute allowedRoles={["student", "instructor", "admin"]}>
      {/* <DashboardLayout /> Always render navbar + sidebar */}
      <AppLayout />
    </RoleRoute>
  ),
  children: [
    { index: true, element: <Navigate to="/dashboard/student" replace /> }, // default

    // Student routes
    { path: "student", element: <StudentDashboard /> },
    { path: "student/enrolled-courses", element: <EnrolledCourses /> },
    // { path: "student/course/:id", element: <CourseContent /> },
    { path: "student/course/:id", element: <Course /> },
    { path: "student/project", element: <Project /> },
    { path: "student/progress", element: <Progress /> },
    { path: "student/certification", element: <Certification /> },
    { path: "student/profile", element: <Profile /> },
    { path: "student/payment", element: <Payment /> },

    // Instructor routes
    { path: "instructor", element: <InstructorDashboard /> },
    { path: "instructor/profile", element: <Profile /> },
    { path: "instructor/manage-students", element: <ManageStudents /> },
    { path: "instructor/upload-courses", element: <UploadCourses /> },
    { path: "instructor/students", element: <ManageStudents /> },
    { path: "instructor/my-courses", element: <MyCourses /> },
    { path: "instructor/assignments", element: <AssignmentReview /> },



  {
    path: "admin",
    element: <AdminDataLayout />,   // 👈 shared state lives here
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "manage-students", element: <AdminManageStudents /> },
      { path: "transaction", element: <Transactions /> }, // or AdminPayments
      { path: "manage-courses", element: <ManageCourses /> },
      { path: "manage-instructors", element: <ManageInstructors /> },
      { path: "manage-events", element: <ManageEvents /> },
      { path: "manage-testimonials", element: <ManageTestimonials /> },
      { path: "addcourse", element: <AddCourse /> },
      { path: "notification", element: <Notification /> },
    ],
  }


    


  ],
},



    // 404
    { path: "*", element: <NotFound /> },
  ];

  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
};

export default AppRouter;
