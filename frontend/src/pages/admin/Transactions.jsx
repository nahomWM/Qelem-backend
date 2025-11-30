import React, { useState } from "react";
import { transactions } from "../../assets/data/transactions";

const Transaction = () => {
  const [openStudent, setOpenStudent] = useState(null);
  const [openCourse, setOpenCourse] = useState(null);

  const handleApprove = (studentId, courseIndex, monthIndex) => {
    console.log("Approve", studentId, courseIndex, monthIndex);
    // Implement approve logic (update status to 'paid')
  };

  const handleReject = (studentId, courseIndex, monthIndex) => {
    console.log("Reject", studentId, courseIndex, monthIndex);
    // Implement reject logic (update status to 'rejected')
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Transaction Management</h1>

      <div className="space-y-4">
        {transactions.map((student) => (
          <div key={student.id} className="bg-white rounded-xl shadow p-4">
            {/* Student Header */}
            <div
              onClick={() =>
                setOpenStudent(openStudent === student.id ? null : student.id)
              }
              className="cursor-pointer flex justify-between items-center"
            >
              <h2 className="font-semibold text-lg">{student.student_name}</h2>
              <span className="text-gray-500">
                {openStudent === student.id ? "-" : "+"}
              </span>
            </div>

            {/* Courses */}
            {openStudent === student.id && (
              <div className="mt-4 ml-4 space-y-3">
                {student.enrolled_courses.map((course, cIndex) => (
                  <div key={cIndex} className="border rounded-lg p-3 bg-gray-50">
                    {/* Course Header */}
                    <div
                      onClick={() =>
                        setOpenCourse(
                          openCourse === `${student.id}-${cIndex}`
                            ? null
                            : `${student.id}-${cIndex}`
                        )
                      }
                      className="cursor-pointer flex justify-between items-center"
                    >
                      <h3 className="font-medium">{course.course_name}</h3>
                      <span className="text-gray-500">
                        {openCourse === `${student.id}-${cIndex}` ? "-" : "+"}
                      </span>
                    </div>

                    {/* Months */}
                    {openCourse === `${student.id}-${cIndex}` && (
                      <table className="w-full mt-3 text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-200">
                            <th className="p-2 border">Month</th>
                            <th className="p-2 border">Due Date</th>
                            <th className="p-2 border">Amount</th>
                            <th className="p-2 border">Status</th>
                            <th className="p-2 border">Method</th>
                            <th className="p-2 border">Receipt</th>
                            <th className="p-2 border">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {course.months.map((m, mIndex) => {
                            const today = new Date();
                            const dueDate = new Date(m.due_date);
                            const isOverdue =
                              m.status === "pending" && today > dueDate;

                            return (
                              <tr key={mIndex} className="hover:bg-gray-100">
                                <td className="p-2 border">
                                  {m.month === "all"
                                    ? "All Months"
                                    : m.month.replace("_", " ")}
                                </td>
                                <td className="p-2 border">
                                  {dueDate.toLocaleDateString()}
                                </td>
                                <td className="p-2 border font-semibold">
                                  {m.amount} ETB
                                </td>
                                <td className="p-2 border">
                                  <span
                                    className={`px-2 py-1 rounded-full text-sm font-medium ${
                                      m.status === "paid"
                                        ? "bg-green-100 text-green-800"
                                        : isOverdue
                                        ? "bg-red-100 text-red-800"
                                        : "bg-yellow-100 text-yellow-800"
                                    }`}
                                  >
                                    {m.status === "paid"
                                      ? "Paid"
                                      : isOverdue
                                      ? "Overdue"
                                      : "Pending"}
                                  </span>
                                </td>
                                <td className="p-2 border capitalize">
                                  {course.method.replace("_", " ")}
                                </td>
                                <td className="p-2 border">
                                  {m.receipt_url ? (
                                    <a
                                      href={m.receipt_url}
                                      target="_blank"
                                      className="text-blue-600 underline"
                                    >
                                      View
                                    </a>
                                  ) : (
                                    "-"
                                  )}
                                </td>
                                <td className="p-2 border space-x-2">
                                  {course.method === "bank_transfer" &&
                                  m.status === "pending" ? (
                                    <>
                                      <button
                                        onClick={() =>
                                          handleApprove(student.id, cIndex, mIndex)
                                        }
                                        className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                                      >
                                        Approve
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleReject(student.id, cIndex, mIndex)
                                        }
                                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                                      >
                                        Reject
                                      </button>
                                    </>
                                  ) : (
                                    "-"
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transaction;
