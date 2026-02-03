import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useUser } from "../../context/UserContext";


const AdminDataLayout = () => {
  const [students, setStudents] = useState([]);
  const { token } = useUser();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("https://qelem-backend.onrender.com/api/admin/users", {
          headers: {
              Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch students");
        }

        const data = await res.json();

        // Map backend data to frontend table structure
        const formatted = data.map((user) => ({
          id: user._id,
          fullName: `${user.firstName} ${user.lastName}`,
          email: user.email,
          phoneNumber: user.phoneNumber,
          educationLevel: user.educationLevel,
          registrationStatus: user.status === "pending" ? "pending" : "registered",
          course: user.course || { name: "N/A", id: "" }, // placeholder if you add course later
          payments: user.payments || [], // placeholder if you track payments
        }));

        setStudents(formatted);
      } catch (err) {
        console.error("❌ Fetch students error:", err.message);
      }
    };

    fetchStudents();
  }, []);

  console.log(students)

  return <Outlet context={{ students, setStudents }} />;
};

export default AdminDataLayout;
