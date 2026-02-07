import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import SkeletonDashboard from "../../components/dashboard/skeleton/SkeletonDashboard";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const API = "https://qelem-backend.onrender.com/api/admin";

const AdminDataLayout = () => {
  const { token } = useUser();

  const [loading, setLoading] = useState(true);

  // Dashboard stats
  const [dashboardStats, setDashboardStats] = useState({
    totalStudents: 0,
    totalInstructors: 0,
    totalCourses: 0,
    monthlyRevenue: 0,
  });

  const [paymentStats, setPaymentStats] = useState({
    totalRevenue: 0,
    pendingPayments: 0,
    paidPayments: 0,
    failedPayments: 0,
  });

  // small dropdowns / lookup data
  const [courses, setCourses] = useState([]);

  // Fetch dashboard summary + payments + courses
  const fetchAdminData = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const headers = { Authorization: `Bearer ${token}` };

      const [dashRes, payRes, coursesRes] = await Promise.all([
        fetch(`${API}/dashboard/stats`, { headers }),
        fetch(`${API}/payments/stats`, { headers }),
        fetch(`${API}/courses`, { headers }),
      ]);

      if (!dashRes.ok || !payRes.ok || !coursesRes.ok) {
        throw new Error("Failed to fetch admin data");
      }

      const [dashData, payData, coursesData] = await Promise.all([
        dashRes.json(),
        payRes.json(),
        coursesRes.json(),
      ]);

      setDashboardStats(dashData);
      setPaymentStats(payData);
      setCourses(coursesData);
    } catch (err) {
      console.error("❌ Admin data fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("AdminDataLayout mounted - fetching data");
    fetchAdminData();
  }, [token]);

  return (
    <div>
    {loading ? (
    <div className="py-36 flex justify-center items-center">
      <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
    </div>
      ) : (
    <Outlet
      context={{
        dashboardStats,
        paymentStats,
        courses,
        fetchAdminData, // allow manual refresh if needed
      }}
    />
    )}
    </div>
  );
};

export default AdminDataLayout;


// import { useState, useEffect } from "react";
// import { Outlet } from "react-router-dom";
// import { useUser } from "../../context/UserContext";


// const AdminDataLayout = () => {
//   const [students, setStudents] = useState([]);
//   const { token } = useUser();

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await fetch("https://qelem-backend.onrender.com/api/admin/users", {
//           headers: {
//               Authorization: `Bearer ${token}`,
//             },
//         });

//        <brodcast >
          
//        </brodcast>

//         if (!res.ok) {
//           throw new Error("Failed to fetch students");
//         }

//         const data = await res.json();

//         // Map backend data to frontend table structure
//         const formatted = data.map((user) => ({
//           id: user._id,
//           fullName: `${user.firstName} ${user.lastName}`,
//           email: user.email,
//           phoneNumber: user.phoneNumber,
//           educationLevel: user.educationLevel,
//           registrationStatus: user.status === "pending" ? "pending" : "registered",
//           course: user.course || { name: "N/A", id: "" }, // placeholder if you add course later
//           payments: user.payments || [], // placeholder if you track payments
//         }));

//         setStudents(formatted);
//       } catch (err) {
//         console.error("❌ Fetch students error:", err.message);
//       }
//     };

//     fetchStudents();
//   }, []);

//   console.log(students)

//   return <Outlet context={{ students, setStudents }} />;
// };

// export default AdminDataLayout;
