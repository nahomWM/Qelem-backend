import React from "react";

const Verify_certificate = () => {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-gray-100">
      {/* Title */}
      <h3 className="text-lg font-semibold mb-4">Verification</h3>

      {/* Input */}
      <div className="flex items-center border rounded-lg overflow-hidden mb-3">
        <span className="px-3 text-gray-500 text-lg">🔍</span>
        <input
          type="text"
          placeholder="Enter certificate ID (e.g., CERT-001)"
          className="w-full px-3 py-2 text-sm focus:outline-none"
        />
      </div>

      {/* Button */}
      <button className="w-full py-2 border border-gray-300 rounded-lg text-gray-700 text-sm hover:bg-gray-100 transition">
        Verify Certificate
      </button>

      {/* Info text */}
      <p className="text-gray-500 text-xs mt-3 flex items-center gap-1">
        🔒 Verification is secure and instant.
      </p>
    </div>
  );
};

export default Verify_certificate;
