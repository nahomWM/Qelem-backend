import React, { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";

import { useNavigate, useParams } from "react-router-dom"; // <-- useParams added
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
  const { id: courseId } = useParams(); // <-- Get courseId from URL
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false);
  const { theme } = useTheme();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("one");
  const [paymentReceipt, setPaymentReceipt] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);

  const [courseData, setCourseData] = useState(null);
  const [loadingCourse, setLoadingCourse] = useState(true);

  const [personalData, setPersonalData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    sex: "",
    education_level: "",
    country : "",
    City: ""
  });

  const [accountData, setAccountData] = useState({
    username: "",
    password: "",
    confirm_password: "",
  });

  // Fetch course details from backend
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`https://qelem-backend.onrender.com/api/courses/${courseId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Course not found");
        setCourseData(data);
        setTotalAmount(data.price); // <-- set initial totalAmount from course price
        setLoadingCourse(false);
      } catch (err) {
        console.error(err);
        setLoadingCourse(false);
        alert("Failed to load course details");
      }
    };
    fetchCourse();
  }, [courseId]);

  if (loadingCourse) {
    return <div className="min-h-screen flex items-center justify-center">Loading course...</div>;
  }

  if (!courseData) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">Course not found</div>;
  }

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalData((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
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
    const requiredPersonal = [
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
    if (personalData.email && !emailIsValid(personalData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    const requiredAccount = ["username", "password", "confirm_password"];
    requiredAccount.forEach((key) => {
      if (!accountData[key] || accountData[key].toString().trim() === "") {
        newErrors[key] = "Please fill this field";
      }
    });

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
    }
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setIsPaymentConfirmed(false);

    // Build submission payload for backend
     // ✅ Build payload for backend
  const payload = {
    username: accountData.username,
    password: accountData.password,
    fullName: `${personalData.first_name} ${personalData.last_name}`,
    email: personalData.email,
    phoneNumber: personalData.phone_number,
    educationLevel: personalData.education_level,
    role: "student",
    courseId: personalData.courseId, // make sure you set it from useParams()
    receipt: paymentMethod === "bank" ? paymentReceipt : null,
  };

  try {
    const res = await fetch("https://qelem-backend.onrender.com/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload), // use payload here
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Registration failed");
    }

    console.log("✅ Registration successful:", data);

    navigate("/registerSuccess");
  } catch (err) {
    console.error("❌ Registration error:", err.message);
    alert(err.message);
  }
};

  // Compute selected plan amount if needed
  const selectedProgram =
    programPricing[selectedPlan] || { months: 0, pricePerMonth: 0 };

  const inputClass = (fieldName) =>
    `w-full rounded-lg p-4 ${errors[fieldName] ? "border-red-500 border" : "border-black border"}`;
  const selectClass = inputClass;

  return (
    <div>
      <Page_Title description={"about"} title={"Registration Form"} />

      <div className="min-h-screen flex items-center justify-center py-16 bg-gray-100 px-4">
        <form
          onSubmit={handleFinalSubmit}
          className="w-full max-w-6xl bg-white rounded-2xl shadow-xl p-10 space-y-8"
        >
          {/* STEP INDICATOR */}
          <div className="flex items-center justify-between">
            <div className={`font-semibold ${step === 1 ? "text-black" : "text-gray-400"}`}>
              1. Fill Form
            </div>
            <div className={`font-semibold ${step === 2 ? "text-black" : "text-gray-400"}`}>
              2. Payment
            </div>
          </div>

          {/* STEP 1: PERSONAL & ACCOUNT */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-bold text-gray-800">Personal & Account Information</h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <input
                    name="first_name"
                    value={personalData.first_name}
                    onChange={handlePersonalChange}
                    placeholder="First Name"
                    className={inputClass("first_name")}
                  />
                </div>
                <div>
                  <input
                    name="last_name"
                    value={personalData.last_name}
                    onChange={handlePersonalChange}
                    placeholder="Last Name"
                    className={inputClass("last_name")}
                  />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    name="email"
                    value={personalData.email}
                    onChange={handlePersonalChange}
                    placeholder="Email"
                    type="email"
                    className={inputClass("email")}
                  />
                </div>
                <div>
                  <PhoneInput
                    country={"et"}
                    enableSearch={true}
                    placeholder="88"
                    value={personalData.phone_number}
                    onChange={(phone, countryData) => {
                      setPersonalData(prev => ({
                        ...prev,
                        phone_number: phone,
                        country: countryData.name   // e.g. "United States"
                      }));
                    }}
                    inputClass={inputClass("phone_number")}
                    containerClass="w-full"
                    inputStyle={{
                      width: "100%"
                    }}
                  />
                </div>
                <div>
                 <select
                    name="sex"
                    value={personalData.sex}
                    onChange={handlePersonalChange}
                    className={selectClass("sex")}
                  >
                    <option value="">Select Gender</option>
                    <option value="Highschool">Male</option>
                    <option value="University">Female</option>
                  </select>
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
                </div>

                <div>
                  <input
                    name="country"
                    value={personalData.country}
                    placeholder="Country"
                    readOnly
                    className={inputClass("country")}
                  />
                </div>


                <div>
                  <input
                    name="city"
                    value={personalData.city}
                    onChange={handlePersonalChange}
                    placeholder="city"
                    className={inputClass("city")}
                  />
                </div>
              </div>

              {/* ACCOUNT INFO */}
              <div className="mt-4">
                <h3 className="font-semibold mb-3">Create Account</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <input
                    name="username"
                    value={accountData.username}
                    onChange={handleAccountChange}
                    placeholder="Username"
                    className={inputClass("username")}
                  />
                  <div>
                 <input
                  name="password"
                  value={accountData.password}
                  onChange={handleAccountChange}
                  placeholder="Password"
                  type="password"
                  minLength={6}
                  required
                  className={inputClass("password")}
                />
                 {accountData.password.length > 0 && accountData.password.length < 6 && (
                  <p className="text-sm text-red-500 mt-1">
                    Password must be at least 6 characters
                  </p>
                )}
                </div>


                  <input
                    name="confirm_password"
                    value={accountData.confirm_password}
                    onChange={handleAccountChange}
                    placeholder="Confirm Password"
                    type="password"
                    className={inputClass("confirm_password")}
                  />
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={goToPayment}
                  className="w-full cursor-pointer lg:w-[50%] py-4 rounded-xl font-semibold"
                  style={{ backgroundColor: theme.colors.primary, color: theme.colors.contrast }}
                >
                  Next → Payment
                </button>
              </div>
            </>
          )}

          {/* STEP 2: PAYMENT */}
          {step === 2 && (
            <>
              <PaymentUI
                months={selectedProgram.months}
                pricePerMonth={courseData.price}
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
