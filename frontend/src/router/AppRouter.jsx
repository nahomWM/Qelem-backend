import React from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import RoleRoute from "./RoleRoute";
import AppLayout from "../layout/dashboard/AppLayout";

// Landing Pages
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
import AssignmentReview from "../pages/instructor/AssignmentReview";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminManageStudents from "../pages/admin/AdminManageStudents";
import Transactions from "../pages/admin/Transactions";
import ManageCourses from "../pages/admin/ManageCourses";
import ManageInstructors from "../pages/admin/ManageInstructors";
import ManageEvents from "../pages/admin/ManageEvents";
import ManageTestimonials from "../pages/admin/ManageTestimonials";
import AddCourse from "../pages/admin/AddCourse";
import Notification from "../pages/admin/Notification";
import AdminDataLayout from "../layout/dashboard/AdminDataLayout";
import ManageFAQ from "../pages/admin/ManageFAQ";
import ManageContacts from "../pages/admin/ManageContacts";
import EventDetail from "../pages/landing/EventDetail";

const AppRouter = () => {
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
        { path: "event-detail/:id", element: <EventDetail /> },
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
          <AppLayout /> {/* Navbar + Sidebar always rendered */}
        </RoleRoute>
      ),
      children: [
        { index: true, element: <Navigate to="student" replace /> }, // default

        // Student Routes
        { path: "student", element: <StudentDashboard /> },
        { path: "student/enrolled-courses", element: <EnrolledCourses /> },
        { path: "student/course/:id", element: <Course /> },
        { path: "student/project", element: <Project /> },
        { path: "student/progress", element: <Progress /> },
        { path: "student/certification", element: <Certification /> },
        { path: "student/profile", element: <Profile /> },
        { path: "student/payment", element: <Payment /> },

        // Instructor Routes
        { path: "instructor", element: <InstructorDashboard /> },
        { path: "instructor/profile", element: <Profile /> },
        { path: "instructor/manage-students", element: <ManageStudents /> },
        { path: "instructor/upload-courses", element: <UploadCourses /> },
        { path: "instructor/my-courses", element: <MyCourses /> },
        { path: "instructor/assignments", element: <AssignmentReview /> },

        // Admin Routes (persistent layout)
        {
          path: "admin",
          element: <AdminDataLayout />, // 👈 mounts once for all admin pages
          children: [
            { index: true, element: <AdminDashboard /> },
            { path: "manage-students", element: <AdminManageStudents /> },
            { path: "transaction", element: <Transactions /> },
            { path: "manage-courses", element: <ManageCourses /> },
            { path: "manage-instructors", element: <ManageInstructors /> },
            { path: "manage-events", element: <ManageEvents /> },
            { path: "manage-faq", element: <ManageFAQ /> },
            { path: "manage-contact", element: <ManageContacts /> },
            { path: "manage-testimonials", element: <ManageTestimonials /> },
            { path: "addcourse", element: <AddCourse /> },
            { path: "notification", element: <Notification /> },
          ],
        },
      ],
    },

    // 404
    { path: "*", element: <NotFound /> },
  ];

  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
};

export default AppRouter;
