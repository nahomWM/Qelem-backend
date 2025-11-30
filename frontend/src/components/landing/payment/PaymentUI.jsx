import React, { useState, useMemo } from "react";

const bankAccounts = {
  CBE: "100000000000",
  BOA: "200000000000",
  AWASH: "300000000000",
};

const PaymentUI = ({
  onPaymentConfirmed,
  setPaymentMethod,
  setSelectedPlan,
  setPaymentReceipt,
  setTotalAmount,
  months ,
  pricePerMonth ,
}) => {
  const [method, setMethodLocal] = useState("chapa");
  const [plan, setPlan] = useState("one");
  const [bank, setBank] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ NEW: Proper confirmation state
  const [isConfirmed, setIsConfirmed] = useState(false);

  const DISCOUNT = (pricePerMonth / 100) * 15;
  console.log(months)

  const totalAmount = useMemo(() => {
    return plan === "all"
      ? months * pricePerMonth - DISCOUNT
      : pricePerMonth;
  }, [plan, months, pricePerMonth]);

  const handleConfirmPayment = () => {
    setError("");

    if (method === "bank") {
      if (!bank) {
        setError("Please select a bank.");
        return;
      }
      if (!receipt) {
        setError("Please upload payment receipt.");
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      setPaymentMethod(method);
      setSelectedPlan(plan);
      setPaymentReceipt(method === "bank" ? receipt : null);
      setTotalAmount(totalAmount);

      // ✅ Real confirmation
      setIsConfirmed(true);
      onPaymentConfirmed(true);
    }, 1200);
  };

  return (
    <div>
      {/* ✅ SUCCESS MESSAGE (now works correctly) */}
      {isConfirmed && (
        <div>
          <div className="space-y-5 text-center">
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
              Payment Completed!
            </h2>
            <p className="text-gray-600">
              Your payment has been completed successfully.
              <br />
              <span className="font-bold">
                Click submit registration to finish.
              </span>
            </p>
          </div>
        </div>
      )}

      {/* ✅ PAYMENT FORM */}
      {!isConfirmed && (
        <div className="w-full bg-white rounded-2xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Complete Your Payment
          </h2>
          <h3 className="text-xl font-bold text-gray-800">Payment</h3>

          {/* ✅ Plan Selection */}
            <div>
              <p className="font-medium mb-3">Select Payment Plan</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["one", ...(months > 1 ? ["all"] : [])].map((type) => (
                  <div
                    key={type}
                    onClick={() => setPlan(type)}
                    className={`relative cursor-pointer rounded-xl p-4 border transition
                      ${
                        plan === type
                          ? "bg-green-600 text-white border-green-600"
                          : "bg-white border-gray-300 hover:border-green-500"
                      }`}
                  >
                    {plan === type && (
                      <div className="absolute top-2 left-2 w-5 h-5 bg-white text-green-600 rounded-full flex items-center justify-center text-xs font-bold">
                        ✓
                      </div>
                    )}

                    <p className="font-semibold text-sm">
                      {type === "one" ? "1 Month" : `${months} Months`}
                    </p>

                    <p className="text-xs opacity-80 mt-1">
                      {type === "all" ? `Save ${DISCOUNT} ETB` : "Monthly payment"}
                    </p>

                    <p className="text-lg font-bold mt-2">
                      {type === "one"
                        ? `${pricePerMonth} ETB`
                        : `${months * pricePerMonth - DISCOUNT} ETB`}
                    </p>
                  </div>
                ))}
              </div>
            </div>


          {/* ✅ Total */}
          <div className="flex justify-between items-center bg-gray-100 rounded-lg p-4 text-sm">
            <span className="font-medium">Total Amount</span>
            <span className="font-bold text-lg">{totalAmount} ETB</span>
          </div>

          {/* ✅ Payment Method */}
          <div className="flex gap-3">
            {["chapa", "bank"].map((m) => (
              <div
                key={m}
                onClick={() => {
                  setMethodLocal(m);
                  setError("");
                }}
                className={`flex-1 cursor-pointer border rounded-lg p-3 text-center text-sm font-medium
                  ${
                    method === m
                      ? "bg-green-600 text-white border-green-600"
                      : "border-gray-300"
                  }`}
              >
                {m === "chapa" ? "Chapa" : "Bank Transfer"}
              </div>
            ))}
          </div>

          {/* ✅ Bank Section */}
          {method === "bank" && (
            <div className="space-y-4">
              <select
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="w-full border rounded-lg p-3"
              >
                <option value="">Select Bank</option>
                <option value="CBE">Commercial Bank of Ethiopia</option>
                <option value="BOA">Bank of Abyssinia</option>
                <option value="AWASH">Awash Bank</option>
              </select>

              {bank && (
                <div className="bg-gray-100 p-4 rounded-lg text-sm space-y-1">
                  <p><strong>Bank:</strong> {bank}</p>
                  <p><strong>Account Name:</strong> Qelem Tech</p>
                  <p><strong>Account No:</strong> {bankAccounts[bank]}</p>
                  <p className="font-semibold mt-2">
                    Amount to Pay: {totalAmount} ETB
                  </p>
                </div>
              )}

              <label className="block cursor-pointer">
                <div className="w-full h-40 border-2 border-dashed rounded-xl flex items-center justify-center text-gray-500 text-sm hover:border-green-600 transition">
                  {receipt ? receipt.name : "Upload Payment Receipt"}
                </div>
                <input
                  type="file"
                  hidden
                  onChange={(e) => setReceipt(e.target.files[0])}
                />
              </label>
            </div>
          )}

          {/* ✅ Error Message */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* ✅ Confirm Button */}
          <button
            type="button"
            onClick={handleConfirmPayment}
            disabled={loading}
            className="lg:w-[50%] w-full bg-green-600 disabled:opacity-50 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
          >
            {loading ? "Processing..." : "Confirm Payment"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentUI;
