import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }

    setLoading(false);
  }, []);

  // 🔐 LOGIN (REAL BACKEND)
  const loginUser = async (username, password) => {
    try {
      const res = await fetch("https://qelem-backend.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.message };
      }

      setUser(data);
      setToken(data.token);

      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.token);

      return { success: true, user: data };
    } catch (error) {
      return {
        success: false,
        message: "Server not reachable. Try again later.",
      };
    }
  };

  // 🚪 LOGOUT
  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider
      value={{ user, token, loading, loginUser, logoutUser }}
    >
      {children}
    </UserContext.Provider>
  );
};
