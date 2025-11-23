import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import StatCard from "../component/Statcard";
import AdminDashboard from "../component/AdminDashboard";


const Home = () => {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    instructors: 0,
    income: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("http://localhost:5000/stat"); 
        const data = await response.json();

        // API returns an object:
        // { students: 120, courses: 5, instructors: 5, income: 1450 }
        setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="container-fluid mt-4">
      {/* <div className="row mb-4">
        <div className="col-12">
          <h2 className="mb-0">Admin Dashboard</h2>
          <small className="text-muted">Overview</small>
        </div>
      </div>

      <div className="row">
        <StatCard title="Students" value={stats.students} icon="bi-people-fill" />
        <StatCard title="Total Courses" value={stats.courses} icon="bi-book" />
        <StatCard title="Instructors" value={stats.instructors} icon="bi-person-badge-fill" />
        <StatCard title="Monthly Income" value={`${stats.income.toLocaleString()} Birr`} icon="bi-cash-stack" />
      </div> */}
      <AdminDashboard />
    </div>
  );
};

export default Home;
