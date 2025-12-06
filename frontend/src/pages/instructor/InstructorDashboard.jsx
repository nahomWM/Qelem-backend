import ActivityItem from "../../components/dashboard/instructor/ActivityItem";
import StatCard from "../../components/dashboard/instructor/StatCard";
import TermChart from "../../components/dashboard/instructor/TermChart";
import { dashboardStats, recentActivity, termCompletionData } from "../../assets/data/instructorDashboard";


const InstructorDashboard = () => {
  return (
    <div className="p-6 space-y-6">

      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-gray-800">Instructor Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={dashboardStats.totalStudents} />
        <StatCard title="Pending Reviews" value={dashboardStats.pendingReviews} />
        <StatCard title="Waiting for Unlock" value={dashboardStats.studentsWaitingUnlock} />
        <StatCard title="Inactive Students" value={dashboardStats.inactiveStudents} />
      </div>

      {/* Charts */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Term Completion Overview</h2>
        <TermChart data={termCompletionData} />
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map(item => (
            <ActivityItem key={item.id} item={item} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default InstructorDashboard;
