import React, { useEffect, useState } from "react";
import { ArrowUp, ArrowDownToDotIcon } from "lucide-react";
import MetricsGrid from "../../components/dashboard/common/more/MetricsGrid";
import MonthlySalesChart from "../../components/dashboard/common/more/MonthlySalesChart";
import MonthlyTarget from "../../components/dashboard/common/more/MonthlyTarget";
import RecentOrders from "../../components/dashboard/common/more/RecentOrders";
import { useUser } from "../../context/UserContext";

const AdminDashboard = () => {
  const { token } = useUser();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("https://qelem-backend.onrender.com/api/admin/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load stats");
        }

        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
      console.log(stats);
      

    fetchStats();
  }, [token]);

  // ⏳ Loading state
  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  // ❌ Error state
  if (error) {
    return (
      <div className="p-6 text-red-600">
        Failed to load dashboard: {error}
      </div>
    );
  }



  // 🧠 Map backend stats → MetricsGrid format
const metrics = [
  {
    label: "Total Students",
    value: stats.totalStudents,
    trend: "up",
    percentage: "5%", // optional
    icon: ArrowUp
  },
  {
    label: "Pending Approvals",
    value: stats.pendingStudents || 0,
    trend: "down",
    percentage: "2%",
    icon: ArrowDownToDotIcon
  },
  {
    label: "Approved Students",
    value: stats.approvedStudents || 0,
    trend: "up",
    percentage: "10%",
    icon: ArrowUp
  },
  {
    label: "Total Revenue",
    value: `${stats.monthlyRevenue} ETB`,
    trend: "up",
    percentage: "15%",
    icon: ArrowUp
  },
];

  return (
    <div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <MetricsGrid metrics={metrics} />
          <MonthlySalesChart data={stats} />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget data={stats} />
        </div>

        <div className="col-span-12">
          <RecentOrders />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
