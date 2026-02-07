import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // initialize from localStorage
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  const [loading, setLoading] = useState(true);

  // ensure loading finishes after checking localStorage
  useEffect(() => {
    setLoading(false);
  }, []);

  const loginUser = async (username, password) => {
    try {
      const res = await fetch("https://qelem-backend.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.message || "Login failed" };
      }

      // set user & token in state AND localStorage
      setUser(data);
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.token);

      return { success: true, user: data };
    } catch (err) {
      return { success: false, message: "Server unreachable" };
    }
  };

  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider value={{ user, token, loading, loginUser, logoutUser }}>
      {children}
    </UserContext.Provider>
  );
};


//--------------- old one ---------------------

// import { createContext, useContext, useState, useEffect } from "react";

// const UserContext = createContext();
// export const useUser = () => useContext(UserContext);

// export const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 🔄 HYDRATE AUTH ON REFRESH
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     const storedToken = localStorage.getItem("token");

//     if (storedUser && storedToken) {
//       setUser(JSON.parse(storedUser));
//       setToken(storedToken);
//     }

//     setLoading(false);
//   }, []);

//   const loginUser = async (username, password) => {
//     try {
//       const res = await fetch("https://qelem-backend.onrender.com/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         return { success: false, message: data.message };
//       }

//       setUser(data);
//       setToken(data.token);
//       localStorage.setItem("user", JSON.stringify(data));
//       localStorage.setItem("token", data.token);

//       return { success: true, user: data };
//     } catch {
//       return { success: false, message: "Server unreachable" };
//     }
//   };

//   const logoutUser = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.clear();
//   };

//   return (
//     <UserContext.Provider
//       value={{ user, token, loading, loginUser, logoutUser }}
//     >
//       {children}
//     </UserContext.Provider>
//   );
// };
