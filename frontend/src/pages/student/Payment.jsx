import React, { useState, useEffect } from "react";
import { useUser } from "../../context/UserContext";
import PaymentUI from "../../components/landing/payment/PaymentUI";


const Payment = () => {
  const { studentData } = useUser();

  const [selectedCourse, setSelectedCourse] = useState(
  studentData?.applied_courses?.[0] || null
);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    method: null,
    selectedMonths: [],
    receipt: null,
    totalAmount: 0,
  });

  useEffect(() => {
    if (studentData?.applied_courses?.length > 0) {
      setSelectedCourse(studentData.applied_courses[0]);
    }
  }, [studentData]);

  if (!studentData) return <p>Loading...</p>;

  // Get unpaid months for selected course
// Guard against null
const unpaidMonths = selectedCourse?.payment?.months
  ? Object.entries(selectedCourse.payment.months)
      .filter(([_, m]) => m.status !== "paied")
      .map(([key, m]) => key)
  : [];
console.log(studentData);

console.log(selectedCourse.price);


  const handlePaymentConfirmed = (method, selectedMonths, receipt, total) => {
    // Update local state
    setPaymentDetails({
      method,
      selectedMonths,
      receipt,
      totalAmount: total,
    });

    // Update course payment status
    const updatedCourse = { ...selectedCourse };
    selectedMonths.forEach((month) => {
      updatedCourse.payment.months[month] = {
        ...updatedCourse.payment.months[month],
        status: "paied",
        date: new Date().toLocaleDateString(),
        amount: updatedCourse.payment.total_price / 3,
      };
    });



    setSelectedCourse(updatedCourse);
    setPaymentConfirmed(true);

    // TODO: Send update to backend to save payment
    
    
  };
console.log(selectedCourse.payment.price)
  return (
   <div className="min-h-screen p-4 bg-gray-100">
  <h1 className="text-2xl font-bold mb-4">Payment</h1>

  {/* ✅ Payment Status Banner */}
  {selectedCourse?.payment?.status && (
    <div
      className={`p-4 mb-6 rounded-xl text-center font-semibold text-white ${
        selectedCourse.payment.status === "eligible"
          ? "bg-green-600"
          : selectedCourse.payment.status === "warning"
          ? "bg-yellow-500"
          : selectedCourse.payment.status === "paid"
          ? "bg-gray-600"
          : "bg-gray-300"
      }`}
    >
      {selectedCourse.payment.status === "eligible" &&
        "✅ You are eligible to pay for this course."}
      {selectedCourse.payment.status === "warning" &&
        "⚠️ Warning: Please complete your payment!"}
      {selectedCourse.payment.status === "paid" &&
        "🎉 All months paid for this course!"}
    </div>
  )}

  {/* Course selection */}
  <div className="mb-6">
    <label className="font-semibold">Select Course:</label>
    <select
      className="ml-3 p-2 border rounded-lg"
      value={selectedCourse?.id || ""}
      onChange={(e) => {
        const course = studentData.applied_courses.find(
          (c) => c.id === parseInt(e.target.value)
        );
        setSelectedCourse(course);
        setPaymentConfirmed(false);
      }}
    >
      {studentData.applied_courses.map((course) => (
        <option key={course.id} value={course.id}>
          {course.course_name}
        </option>
      ))}
    </select>
  </div>

  {/* Payment form */}
  {unpaidMonths?.length === 0 ? (
    <div className="bg-green-100 p-6 rounded-xl text-green-800 text-center">
      <h2 className="text-xl font-bold mb-2">
        All months paid for {selectedCourse.course_name}!
      </h2>
      <p>You have completed all payments for this course.</p>
    </div>
  ) : (
    <PaymentUI
      months={unpaidMonths.length}
      pricePerMonth={selectedCourse.price} // split price
      onPaymentConfirmed={handlePaymentConfirmed}
      unpaidMonths={unpaidMonths}
    />
  )}
  {console.log(selectedCourse.payment.price)
  }

  {/* Payment status table */}
  <div className="mt-6 bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="font-bold text-xl mb-6">
      Payment Status for {selectedCourse?.course_name || "N/A"}
    </h3>

    {selectedCourse &&
      Object.entries(selectedCourse.payment.months).map(([month, m]) => (
        <div
          key={month}
          className="flex flex-col md:flex-row md:items-center justify-between bg-gray-50 p-4 mb-4 rounded-xl shadow-sm hover:shadow-md transition"
        >
          {/* Month */}
          <div className="mb-2 md:mb-0 md:w-1/4 font-semibold capitalize">
            {month.replace("_", " ")}
          </div>

          {/* Date */}
          <div className="mb-2 md:mb-0 md:w-1/4 text-gray-600">{m.date || "-"}</div>

          {/* Status */}
          <div className="mb-2 md:mb-0 md:w-1/4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                m.status === "paied"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {m.status === "paied" ? "Paid" : "Unpaid"}
            </span>
          </div>

          {/* Amount */}
          <div className="md:w-1/4 font-bold text-right text-gray-800">
            {m.amount || "-"} ETB
          </div>
        </div>
      ))}
  </div>
</div>

  );
};

export default Payment;
