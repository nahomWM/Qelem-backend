import React from "react";
import { Link } from "react-router-dom";

const RegisterSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-10 text-center space-y-6">
        
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Registration Successful 
        </h2>

        <p className="text-gray-600">
          Your registration has been completed successfully.  
          Our team will review your payment and contact you soon.
        </p>

        <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-700">
          <p>
            If you paid by bank transfer, please make sure you uploaded your
            receipt.
          </p>
          <p className="mt-1">
            You can contact us on Telegram for faster confirmation.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            to="/login"
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Go to Login
          </Link>

          <Link
            to="/"
            className="w-full border border-black py-3 rounded-xl font-semibold hover:bg-black hover:text-white transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterSuccess;
