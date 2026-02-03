import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { initialStudents } from "../../assets/data/initialStudents";

const AdminDataLayout = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // -------- Fetch from API later --------
    // fetch("/api/admin/students")
    //   .then((res) => res.json())
    //   .then((data) => setStudents(data))
    //   .catch((err) => console.error(err));

    // -------- Using local JS data for now --------
    setStudents(initialStudents);
  }, []);

  return <Outlet context={{ students, setStudents }} />;
};

export default AdminDataLayout;
