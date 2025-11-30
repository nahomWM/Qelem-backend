import { createContext, useContext, useState, useEffect } from "react";
import { students } from "../assets/data/students.js";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  const [studentData, setStudentData] = useState(() => {
    if (user) {
      return students.find((s) => s.username === user.username) || null;
    }
    return null;
  });

  // Sync studentData when user changes
  useEffect(() => {
    if (user) {
      const fullData = students.find((s) => s.username === user.username);
      setStudentData(fullData || null);
    } else {
      setStudentData(null);
    }
  }, [user]);

  // loginUser now expects username & password
  const loginUser = (username, password) => {
    const found = students.find(
      (u) => u.username === username && u.password === password
    );

    if (!found)
      return { success: false, message: "Invalid username or password" };

    setUser(found);
    localStorage.setItem("user", JSON.stringify(found));

    // set full student data
    const fullData = students.find((s) => s.username === found.username);
    setStudentData(fullData || null);

    return { success: true, user: found };
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    setUser(null);
    setStudentData(null);
  };

  return (
    <UserContext.Provider
      value={{ user, studentData, loginUser, logoutUser }}
    >
      {children}
    </UserContext.Provider>
  );
};






// //------------ work when backend finished --------------
// import React, { createContext, useContext, useState, useEffect } from "react";

// const UserContext = createContext();

// export const useUser = () => useContext(UserContext);

// export const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   //  Check for token on refresh (backend-ready)
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const token = localStorage.getItem("token");
//     if (storedUser && token) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const loginUser = (userData, token) => {
//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));
//     localStorage.setItem("token", token); // backend token
//   };

//   const logoutUser = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//   };

//   return (
//     <UserContext.Provider value={{ user, loginUser, logoutUser }}>
//       {children}
//     </UserContext.Provider>
//   );
// };
