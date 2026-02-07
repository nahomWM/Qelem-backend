import React from "react";
import { ArrowUp, ArrowDownToDotIcon } from "lucide-react";
import MetricsGrid from "../../components/dashboard/common/more/MetricsGrid";
import MonthlySalesChart from "../../components/dashboard/common/more/MonthlySalesChart";
import MonthlyTarget from "../../components/dashboard/common/more/MonthlyTarget";
import RecentOrders from "../../components/dashboard/common/more/RecentOrders";
import { useOutletContext } from "react-router-dom";

const AdminDashboard = () => {
  // Get dashboard stats from AdminDataLayout context
  const { dashboardStats, paymentStats } = useOutletContext();


  // Map backend stats → MetricsGrid format
  const metrics = [
    {
      label: "Total Students",
      value: dashboardStats.totalStudents,
      trend: "up",
      percentage: "5%", // optional
      icon: ArrowUp,
    },
    {
      label: "Total Courses",
      value: dashboardStats.totalCourses,
      trend: "down",
      percentage: "2%",
      icon: ArrowDownToDotIcon,
    },
    {
      label: "Total Instructors",
      value: dashboardStats.totalInstructors,
      trend: "up",
      percentage: "10%",
      icon: ArrowUp,
    },
    {
      label: "Total Revenue",
      value: `${paymentStats.totalRevenue} ETB`,
      trend: "up",
      percentage: "15%",
      icon: ArrowUp,
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <MetricsGrid metrics={metrics} />
          <MonthlySalesChart data={paymentStats} />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget data={paymentStats} />
        </div>

        <div className="col-span-12">
          {/* <RecentOrders /> */}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
