import React, { useState, useEffect } from "react";
import LoginPage from "./LoginPage";


import { students } from "./assets/students";
import Admin_App from "./Admin_dashboard/Admin_App";
import Instructor_App from "./Instructor/Instructor_App";
import Learner_App from "./lerner_dashboard/Learner_App";

const App = () => {
  const [auth, setAuth] = useState({ role: null, user: null });

  // Load auth from localStorage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth");
    if (storedAuth) {
      setAuth(JSON.parse(storedAuth));
    }
  }, []);

  // Handle login (from LoginPage)
  const handleLogin = ({ username, password }) => {
    // ----- FRONTEND-ONLY LOGIN -----
    const user = students.find(
      (s) => s.username === username && s.password === password
    );
    if (user) {
      const role = user.role;
      setAuth({ role, user });
      localStorage.setItem("auth", JSON.stringify({ role, user }));
      return true;
    } else {
      return false;
    }

    // ----- BACKEND LOGIN (COMMENTED) -----
    /*
    fetch("https://your-backend.com/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          localStorage.setItem("token", data.token);
          setAuth({ role: data.role, user: data.user });
        }
      });
    */
  };

  // Handle logout
  const handleLogout = () => {
    setAuth({ role: null, user: null });
    localStorage.removeItem("auth");
    // localStorage.removeItem("token"); // for backend token
  };
 

  if (!auth.role) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (auth.role === "learner") {
    return <Learner_App student={auth.user} handleLogout={handleLogout} />;
  }

  if (auth.role === "admin") {
    return <Admin_App user={auth.user} handleLogout={handleLogout} />;
  }

    if (auth.role === "instructor") {
    return <Instructor_App user={auth.user} handleLogout={handleLogout} />;
  }

  

  return null;
};

export default App;
