import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Home,
  Calendar,
  Users,
  BookOpen,
  HelpCircle,
  Settings,
  DollarSign,
} from "lucide-react";

const learnerData = [
  { month: "Jan", learners: 800 },
  { month: "Feb", learners: 1200 },
  { month: "Mar", learners: 1800 },
  { month: "Apr", learners: 2500 },
  { month: "May", learners: 3200 },
  { month: "Jun", learners: 4000 },
  { month: "Jul", learners: 3800 },
  { month: "Aug", learners: 4200 },
  { month: "Sep", learners: 4600 },
  { month: "Oct", learners: 5100 },
  { month: "Nov", learners: 4900 },
  { month: "Dec", learners: 5200 },
];

const categoryData = [
  { name: "Web Dev", value: 400 },
  { name: "Python", value: 300 },
  { name: "AI/ML", value: 200 },
  { name: "Design", value: 150 },
];

const COLORS = ["#0ea5e9", "#6366f1", "#f59e0b", "#10b981"];

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col p-6">
        <div className="flex flex-col items-center text-center mb-10">
          <img
            src="https://randomuser.me/api/portraits/men/45.jpg"
            alt="Admin Avatar"
            className="w-16 h-16 rounded-full mb-2 border"
          />
          <h2 className="text-lg font-semibold">Muluken</h2>
          <p className="text-sm text-gray-500">Admin</p>
        </div>

        <nav className="space-y-6">
          {[
            { name: "Home", icon: <Home size={20} /> },
            { name: "Courses", icon: <BookOpen size={20} /> },
            { name: "Learners", icon: <Users size={20} /> },
            { name: "Instructors", icon: <Users size={20} /> },
            { name: "Payments", icon: <DollarSign size={20} /> },
            { name: "Help", icon: <HelpCircle size={20} /> },
            { name: "Settings", icon: <Settings size={20} /> },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600 cursor-pointer transition"
            >
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Kelem Tech Dashboard</h1>
          <div className="flex items-center gap-4">
            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt="Admin"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Cards Section */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Total Learners", value: "3,200" },
              { title: "Active Instructors", value: "42" },
              { title: "Courses", value: "18" },
              { title: "Total Revenue", value: "$12,400" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-lg shadow border text-center"
              >
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <h3 className="text-2xl font-bold text-blue-600 mt-1">
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Learners Growth Chart */}
            <div className="bg-white p-6 rounded-lg shadow border">
              <h3 className="text-lg font-semibold mb-4">
                Learners Growth (Monthly)
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={learnerData}>
                  <XAxis dataKey="month" stroke="#555" />
                  <YAxis stroke="#555" />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="learners"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Learners by Category */}
            <div className="bg-white p-6 rounded-lg shadow border">
              <h3 className="text-lg font-semibold mb-4">
                Learners by Category
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
