import React, { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  DollarSign,
} from "lucide-react";
import API from "../../utils/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState([]);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, enrollmentsRes, paymentsRes] = await Promise.all([
          API.get("/admin/dashboard/stats"),
          API.get("/admin/enrollments/recent"),
          API.get("/admin/payments/recent"),
        ]);

        const s = statsRes.data;
        setStats([
          {
            title: "Total Students",
            value: s.totalStudents,
            icon: <Users className="w-6 h-6" />,
            color: "bg-emerald-100 text-emerald-700",
          },
          {
            title: "Total Instructors",
            value: s.totalInstructors,
            icon: <GraduationCap className="w-6 h-6" />,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Total Courses",
            value: s.totalCourses,
            icon: <BookOpen className="w-6 h-6" />,
            color: "bg-purple-100 text-purple-700",
          },
          {
            title: "Monthly Revenue",
            value: `${s.monthlyRevenue.toLocaleString()} ETB`,
            icon: <DollarSign className="w-6 h-6" />,
            color: "bg-yellow-100 text-yellow-700",
          },
        ]);

        setRecentEnrollments(enrollmentsRes.data);
        setRecentPayments(paymentsRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-6 text-center">Loading Dashboard...</div>;

  return (
    <div className="p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Admin Dashboard
      </h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white shadow rounded-xl p-5 flex items-center gap-4 border border-gray-100 hover:shadow-lg transition"
          >
            <div className={`p-3 rounded-full ${s.color}`}>
              {s.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm">{s.title}</p>
              <h2 className="text-2xl font-bold">{s.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">

        {/* Recent Enrollments */}
        <div className="bg-white shadow rounded-xl p-5 border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Recent Enrollments
          </h2>

          <div className="space-y-4">
            {recentEnrollments.map((e, i) => (
              <div key={i} className="flex justify-between items-center border-b pb-3">
                <div>
                  <p className="font-semibold">{e.user?.firstName} {e.user?.lastName}</p>
                  <p className="text-gray-500 text-sm">{e.course?.title}</p>
                </div>
                <span className="text-gray-400 text-sm">{new Date(e.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Chart Placeholder */}
        <div className="bg-white shadow rounded-xl p-5 border border-gray-100 lg:col-span-2">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Monthly Revenue
          </h2>

          <div className="h-60 bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart Coming Soon...</p>
          </div>
        </div>
      </div>

      {/* Recent Payments Table */}
      <div className="bg-white shadow rounded-xl p-5 border border-gray-100 mt-10">
        <h2 className="text-xl font-bold mb-5 text-gray-800">
          Recent Payments
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-700">
                <th className="p-3">Student</th>
                <th className="p-3">Course</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((p, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-3">{p.user?.firstName} {p.user?.lastName}</td>
                  <td className="p-3">{p.course?.title}</td>
                  <td className="p-3 font-semibold">{p.amount} ETB</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold 
                      ${p.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                        }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
