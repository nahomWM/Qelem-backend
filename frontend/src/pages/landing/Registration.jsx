import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Page_Title from "../../components/landing/Page_Title";
import PaymentUI from "../../components/landing/payment/PaymentUI";
import { useTheme } from "../../context/ThemeContext";

const programPricing = {
  intro: { months: 1, pricePerMonth: 800 },
  frontend: { months: 3, pricePerMonth: 1500 },
  backend: { months: 3, pricePerMonth: 1700 },
  fullstack: { months: 4, pricePerMonth: 2000 },
};

const emailIsValid = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());

const Registration = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false);
  const { theme } = useTheme();


  
  const [paymentMethod, setPaymentMethod] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("one");
  const [paymentReceipt, setPaymentReceipt] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);

  const [personalData, setPersonalData] = useState({
    program_type: "",
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    telegram: "",
    education_level: "",
  });

  const [accountData, setAccountData] = useState({
    username: "",
    password: "",
    confirm_password: "",
  });

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalData((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    // clear related errors (e.g., email format)
    if (name === "email") setErrors((prev) => ({ ...prev, email: "" }));
  };

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccountData((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    if (name === "password" || name === "confirm_password") {
      setErrors((prev) => ({ ...prev, confirm_password: "" }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};

    // required personal fields
    const requiredPersonal = [
      "program_type",
      "first_name",
      "last_name",
      "email",
      "phone_number",
      "telegram",
      "education_level",
    ];
    requiredPersonal.forEach((key) => {
      if (!personalData[key] || personalData[key].toString().trim() === "") {
        newErrors[key] = "Please fill this field";
      }
    });

    // email format
    if (personalData.email && !emailIsValid(personalData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // required account fields
    const requiredAccount = ["username", "password", "confirm_password"];
    requiredAccount.forEach((key) => {
      if (!accountData[key] || accountData[key].toString().trim() === "") {
        newErrors[key] = "Please fill this field";
      }
    });

    // password match (only if both provided)
    if (
      accountData.password &&
      accountData.confirm_password &&
      accountData.password !== accountData.confirm_password
    ) {
      newErrors.confirm_password = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goToPayment = () => {
    if (validateStep1()) {
      setStep(2);
    } else {
      // focus first error field (optional): find first key and focus by name
      const firstKey = Object.keys(errors)[0];
      if (firstKey) {
        const el = document.getElementsByName(firstKey)[0];
        if (el) el.focus();
      }
    }
  };

  const handleFinalSubmit = async (e) => {
  e.preventDefault();
  setIsPaymentConfirmed(false);

  // ✅ Build final submission payload
  const submissionData = {
    personalData: {
      ...personalData,
    },

    accountData: {
      username: accountData.username,
      password: accountData.password,
    },

    payment: {
      method: paymentMethod,        // "chapa" | "bank"
      plan: selectedPlan,           // "one" | "all"
      months: selectedProgram.months,
      pricePerMonth: selectedProgram.pricePerMonth,
      totalAmount: totalAmount,
      status: paymentMethod === "chapa" ? "paid" : "pending",

      receiptImage:
        paymentMethod === "bank" ? paymentReceipt : null,
    },

    createdAt: new Date().toISOString(),
   
  };

  console.log("✅ READY FOR DATABASE:", submissionData);

  /*
  REAL API CALL (later)
  await fetch("http://localhost:5000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submissionData),
  });
  */

  navigate("/registerSuccess");
};


  const selectedProgram =
    programPricing[personalData.program_type] || { months: 0, pricePerMonth: 0 };

  // helper for input border classes: default black, red on error
  const inputClass = (fieldName) =>
    `w-full rounded-lg p-4 ${errors[fieldName] ? "border-red-500 border" : "border-black border"}`;

  const selectClass = inputClass; // same style for selects

  return (
    <div>
      <Page_Title description={"about"} title={"Registration Form"} />

      <div className="min-h-screen flex items-center justify-center py-16 bg-gray-100 px-4">
        <form
          onSubmit={handleFinalSubmit}
          className="w-full max-w-6xl bg-white rounded-2xl shadow-xl p-10 space-y-8"
        >
          <div className="flex items-center justify-between">
            <div className={`font-semibold ${step === 1 ? "text-black" : "text-gray-400"}`}>
              1. Fill Form
            </div>
            <div className={`font-semibold ${step === 2 ? "text-black" : "text-gray-400"}`}>
              2. Payment
            </div>
          </div>

          {step === 1 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800">Personal & Account Information</h2>

              <div>
                <label className="block mb-2 font-medium">Course Type</label>
                <select
                  name="program_type"
                  value={personalData.program_type}
                  onChange={handlePersonalChange}
                  className={selectClass("program_type")}
                >
                  <option value="">Select Program</option>
                  <option value="intro">Intro To Web Development</option>
                  <option value="frontend">Frontend Development</option>
                  <option value="backend">Backend Development</option>
                  <option value="fullstack">Full Stack Development</option>
                </select>
                {errors.program_type && <p className="text-sm text-red-500 mt-1">{errors.program_type}</p>}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <input
                    name="first_name"
                    value={personalData.first_name}
                    onChange={handlePersonalChange}
                    placeholder="First Name"
                    className={inputClass("first_name")}
                  />
                  {errors.first_name && <p className="text-sm text-red-500 mt-1">{errors.first_name}</p>}
                </div>

                <div>
                  <input
                    name="last_name"
                    value={personalData.last_name}
                    onChange={handlePersonalChange}
                    placeholder="Last Name"
                    className={inputClass("last_name")}
                  />
                  {errors.last_name && <p className="text-sm text-red-500 mt-1">{errors.last_name}</p>}
                </div>

                <div>
                  <input
                    name="email"
                    value={personalData.email}
                    onChange={handlePersonalChange}
                    placeholder="Email"
                    className={inputClass("email")}
                    type="email"
                  />
                  {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <input
                    name="phone_number"
                    value={personalData.phone_number}
                    onChange={handlePersonalChange}
                    placeholder="Phone Number"
                    className={inputClass("phone_number")}
                  />
                  {errors.phone_number && <p className="text-sm text-red-500 mt-1">{errors.phone_number}</p>}
                </div>

                <div>
                  <input
                    name="telegram"
                    value={personalData.telegram}
                    onChange={handlePersonalChange}
                    placeholder="Telegram Username"
                    className={inputClass("telegram")}
                  />
                  {errors.telegram && <p className="text-sm text-red-500 mt-1">{errors.telegram}</p>}
                </div>

                <div>
                  <select
                    name="education_level"
                    value={personalData.education_level}
                    onChange={handlePersonalChange}
                    className={selectClass("education_level")}
                  >
                    <option value="">Education Level</option>
                    <option value="Highschool">High-school</option>
                    <option value="University">University</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.education_level && <p className="text-sm text-red-500 mt-1">{errors.education_level}</p>}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3 mt-4">Create Account</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div>
                    <input
                      name="username"
                      value={accountData.username}
                      onChange={handleAccountChange}
                      placeholder="Username"
                      className={inputClass("username")}
                    />
                    {errors.username && <p className="text-sm text-red-500 mt-1">{errors.username}</p>}
                  </div>

                  <div>
                    <input
                      name="password"
                      value={accountData.password}
                      onChange={handleAccountChange}
                      placeholder="Password"
                      type="password"
                      className={inputClass("password")}
                    />
                    {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
                  </div>

                  <div>
                    <input
                      name="confirm_password"
                      value={accountData.confirm_password}
                      onChange={handleAccountChange}
                      placeholder="Confirm Password"
                      type="password"
                      className={inputClass("confirm_password")}
                    />
                    {errors.confirm_password && (
                      <p className="text-sm text-red-500 mt-1">{errors.confirm_password}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={goToPayment}
                  className="w-full cursor-pointer lg:w-[50%] bg-black text-white py-4 rounded-xl font-semibold"
                  style={{
                backgroundColor: theme.colors.primary,
                color: theme.colors.contrast,
              }}
                >
                  Next → Payment
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              

              <PaymentUI
                  months={selectedProgram.months}
                  pricePerMonth={selectedProgram.pricePerMonth}
                  onPaymentConfirmed={setIsPaymentConfirmed}
                  setPaymentMethod={setPaymentMethod}
                  setSelectedPlan={setSelectedPlan}
                  setPaymentReceipt={setPaymentReceipt}
                  setTotalAmount={setTotalAmount}
                />

                <div className="flex justify-between gap-4 pt-15">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 border border-black py-4 rounded-xl font-semibold"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    disabled={!isPaymentConfirmed}
                    className={`w-1/2 py-4 rounded-xl font-semibold ${
                      isPaymentConfirmed
                        ? "bg-green-400 text-white cursor-pointer"
                        : "bg-gray-400 text-white cursor-not-allowed"
                    }`}
                     
                          >
                    Submit Registration
                  </button>
                </div>

            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default Registration;
