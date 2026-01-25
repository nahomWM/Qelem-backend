import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { assets } from "../../assets/assets";
import { students } from "../../assets/data/students.js";

// const mockUsers = [
//   { username: "admin1", password: "admin123", role: "admin" },
//   { username: "student1", password: "student123", role: "student" },
//   { username: "instructor1", password: "instructor123", role: "instructor" },
// ];

const Login = () => {
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { loginUser } = useUser();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await loginUser(loginData.username, loginData.password);

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate(`/dashboard/${result.user.role}`);
  };
  // //------------ work when backend finished --------------

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   setLoading(true);

  //   try {
  //     //  Call backend API
  //     const res = await fetch("http://your-backend/api/login", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(loginData),
  //     });

  //     const data = await res.json();

  //     if (!res.ok) throw new Error(data.message || "Login failed");

  //     //  Save user + token from backend
  //     loginUser(data.user, data.token);

  //     //  Redirect based on role
  //     navigate(`/dashboard/${data.user.role}`);
  //   } catch (err) {
  //     console.log("Backend offline, fallback to mock login...");
  //     // fallback mock login
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  return (
    <div className="flex min-h-screen">
      <div className="hidden md:flex flex-1 items-center justify-center bg-[#e6f2f2]">
        <img src={assets.login2} alt="Login Illustration" className="mt-20 max-w-full max-h-[130%]" />
      </div>

      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white">
        <div className="flex items-center mb-8">
          <img src={assets.logo} alt="Qelem Tech" className="h-18 w-18 mr-3" />
          {/* <h2 className="text-3xl md:text-5xl font-bold text-[#0b4e4e]">Qelem Technology</h2> */}
        </div>

        <h2 className="text-xl font-bold mb-2 text-[#0b4e4e]">Login To Portal</h2>
        <p className="text-gray-600 mb-6">Welcome Back! Login to your account to continue.</p>

        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter your username"
            value={loginData.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl mt-3 ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0b4e4e] text-white hover:bg-[#094040]"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
