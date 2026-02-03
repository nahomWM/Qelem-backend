import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { assets } from "../../assets/assets";

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { loginUser } = useUser();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ CORRECT ASYNC SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await loginUser(
      loginData.username,
      loginData.password
    );

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate(`/dashboard/${result.user.role}`);
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden md:flex flex-1 items-center justify-center bg-[#e6f2f2]">
        <img
          src={assets.login2}
          alt="Login Illustration"
          className="mt-20 max-w-full max-h-[130%]"
        />
      </div>

      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white">
        <div className="flex items-center mb-8">
          <img src={assets.logo} alt="Qelem Tech" className="h-18 w-18 mr-3" />
        </div>

        <h2 className="text-xl font-bold mb-2 text-[#0b4e4e]">
          Login To Portal
        </h2>
        <p className="text-gray-600 mb-6">
          Welcome Back! Login to your account to continue.
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter your username"
            value={loginData.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl mt-3 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#0b4e4e] text-white hover:bg-[#094040]"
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
