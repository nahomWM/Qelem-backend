import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { assets } from "../../assets/assets";
import { ChevronLeftIcon, EyeIcon, EyeOff } from "lucide-react";

const LoginForm = () => {

  const [showPassword, setShowPassword] = useState(false);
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
    <div className="flex flex-col flex-1">
      <div className="w-full max-w-md pt-10 mx-auto">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Back to Home
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
       <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign In
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p>
            
            {error && (
              <div className="bg-red-100 text-red-700 p-3 rounded-lg mt-5 text-sm">
                {error}
              </div>
             )}

          </div>

       <div>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
           <div>
              <label>
                Username <span className="text-error-500">*</span>{" "}
              </label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                value={loginData.username}
                onChange={handleChange}
                className="mt-2 w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
                required
              />
            </div>

            <div>
               <label>
                Password <span className="text-error-500">*</span>{" "}
              </label>
              <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={handleChange}
                className="mt-2 w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute z-30 -translate-y-1/2 cursor-pointer right-5 top-8"
              >
                {showPassword ? (
                  <EyeIcon size={20} />
                ) : (
                  <EyeOff size={20}/>
                )}
              </span>
              </div>
            </div>

             <div className="flex items-center justify-between">
              <Link
                  to="/reset-password"
                  className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Forgot password?
              </Link>

              </div>
              <div>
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
              </div>
          </div>
        </form>
        </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
