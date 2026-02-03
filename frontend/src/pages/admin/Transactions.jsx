import { useState, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { togglePaymentApproval } from "../../utils/payment";
import { Search, Receipt, ExternalLink, Inbox, DollarSign, Check, X } from "lucide-react";

const Transactions = () => {
  const { students, setStudents } = useOutletContext();
  const [filterStatus, setFilterStatus] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");

  const transactions = useMemo(() => {
    return students
      .filter(s => s.registrationStatus === "registered")
      .flatMap(s => (s.paymentHistory || [])
        .filter(p => p.receipt)
        .map(p => ({ ...p, studentName: s.fullName, studentId: s.id }))
      )
      .filter(p => {
        const matchesStatus = p.status === filterStatus;
        const matchesSearch = p.studentName.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
      });
  }, [students, filterStatus, searchTerm]);

  const handleTogglePaymentApproval = (studentId, paymentId, approve) => {
    setStudents(togglePaymentApproval(students, studentId, paymentId, approve));
  };

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-amber-100 text-amber-700 border-amber-200",
      approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
      disapproved: "bg-rose-100 text-rose-700 border-rose-200",
    };
    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className=" max-w-9xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header & Search Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Transactions</h2>
          <p className="text-gray-500 mt-1">Verify and manage student payment submissions.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative group w-full sm:w-auto">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-inner border border-gray-200 dark:border-gray-700">
            {["pending", "approved", "disapproved"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  filterStatus === status 
                    ? "bg-white dark:bg-gray-700 text-blue-600 shadow-sm" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {status.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Student</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Receipt</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {transactions.map((p) => (
                <tr key={`${p.studentId}-${p.id}`} className="hover:bg-gray-50/30 dark:hover:bg-gray-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900 dark:text-white">{p.studentName}</p>
                    <p className="text-xs text-gray-400 font-medium">Due: {p.dueDate}</p>
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-gray-800 dark:text-gray-200">${p.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <a 
                      href={`/${p.receipt}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center justify-center p-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-all"
                    >
                      <Receipt size={18} />  View
                    </a>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px]  uppercase tracking-tighter border ${getStatusStyle(p.status)}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {p.status === "pending" ? (
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleTogglePaymentApproval(p.studentId, p.id, true)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg text-xs font-bold transition-all"
                        >
                          <Check size={14} strokeWidth={3} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleTogglePaymentApproval(p.studentId, p.id, false)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-lg text-xs font-bold transition-all"
                        >
                          <X size={14} strokeWidth={3} />
                          Decline
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {transactions.length === 0 && (
          <div className="py-24 flex flex-col items-center justify-center text-center">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-4">
              <Inbox className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">No pending requests</h3>
            <p className="text-gray-500 max-w-xs">Everything is up to date.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;


// import React, { useState } from "react";
// import { transactions } from "../../assets/data/transactions";

// const Transaction = () => {
//   const [openStudent, setOpenStudent] = useState(null);
//   const [openCourse, setOpenCourse] = useState(null);

//   const handleApprove = (studentId, courseIndex, monthIndex) => {
//     console.log("Approve", studentId, courseIndex, monthIndex);
//     // Implement approve logic (update status to 'paid')
//   };

//   const handleReject = (studentId, courseIndex, monthIndex) => {
//     console.log("Reject", studentId, courseIndex, monthIndex);
//     // Implement reject logic (update status to 'rejected')
//   };

//   return (
//     <div className="min-h-screen p-6 bg-gray-100">
//       <h1 className="text-2xl font-bold mb-6">Transaction Management</h1>

//       <div className="space-y-4">
//         {transactions.map((student) => (
//           <div key={student.id} className="bg-white rounded-xl shadow p-4">
//             {/* Student Header */}
//             <div
//               onClick={() =>
//                 setOpenStudent(openStudent === student.id ? null : student.id)
//               }
//               className="cursor-pointer flex justify-between items-center"
//             >
//               <h2 className="font-semibold text-lg">{student.student_name}</h2>
//               <span className="text-gray-500">
//                 {openStudent === student.id ? "-" : "+"}
//               </span>
//             </div>

//             {/* Courses */}
//             {openStudent === student.id && (
//               <div className="mt-4 ml-4 space-y-3">
//                 {student.enrolled_courses.map((course, cIndex) => (
//                   <div key={cIndex} className="border rounded-lg p-3 bg-gray-50">
//                     {/* Course Header */}
//                     <div
//                       onClick={() =>
//                         setOpenCourse(
//                           openCourse === `${student.id}-${cIndex}`
//                             ? null
//                             : `${student.id}-${cIndex}`
//                         )
//                       }
//                       className="cursor-pointer flex justify-between items-center"
//                     >
//                       <h3 className="font-medium">{course.course_name}</h3>
//                       <span className="text-gray-500">
//                         {openCourse === `${student.id}-${cIndex}` ? "-" : "+"}
//                       </span>
//                     </div>

//                     {/* Months */}
//                     {openCourse === `${student.id}-${cIndex}` && (
//                       <table className="w-full mt-3 text-left border-collapse">
//                         <thead>
//                           <tr className="bg-gray-200">
//                             <th className="p-2 border">Month</th>
//                             <th className="p-2 border">Due Date</th>
//                             <th className="p-2 border">Amount</th>
//                             <th className="p-2 border">Status</th>
//                             <th className="p-2 border">Method</th>
//                             <th className="p-2 border">Receipt</th>
//                             <th className="p-2 border">Action</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {course.months.map((m, mIndex) => {
//                             const today = new Date();
//                             const dueDate = new Date(m.due_date);
//                             const isOverdue =
//                               m.status === "pending" && today > dueDate;

//                             return (
//                               <tr key={mIndex} className="hover:bg-gray-100">
//                                 <td className="p-2 border">
//                                   {m.month === "all"
//                                     ? "All Months"
//                                     : m.month.replace("_", " ")}
//                                 </td>
//                                 <td className="p-2 border">
//                                   {dueDate.toLocaleDateString()}
//                                 </td>
//                                 <td className="p-2 border font-semibold">
//                                   {m.amount} ETB
//                                 </td>
//                                 <td className="p-2 border">
//                                   <span
//                                     className={`px-2 py-1 rounded-full text-sm font-medium ${
//                                       m.status === "paid"
//                                         ? "bg-green-100 text-green-800"
//                                         : isOverdue
//                                         ? "bg-red-100 text-red-800"
//                                         : "bg-yellow-100 text-yellow-800"
//                                     }`}
//                                   >
//                                     {m.status === "paid"
//                                       ? "Paid"
//                                       : isOverdue
//                                       ? "Overdue"
//                                       : "Pending"}
//                                   </span>
//                                 </td>
//                                 <td className="p-2 border capitalize">
//                                   {course.method.replace("_", " ")}
//                                 </td>
//                                 <td className="p-2 border">
//                                   {m.receipt_url ? (
//                                     <a
//                                       href={m.receipt_url}
//                                       target="_blank"
//                                       className="text-blue-600 underline"
//                                     >
//                                       View
//                                     </a>
//                                   ) : (
//                                     "-"
//                                   )}
//                                 </td>
//                                 <td className="p-2 border space-x-2">
//                                   {course.method === "bank_transfer" &&
//                                   m.status === "pending" ? (
//                                     <>
//                                       <button
//                                         onClick={() =>
//                                           handleApprove(student.id, cIndex, mIndex)
//                                         }
//                                         className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                                       >
//                                         Approve
//                                       </button>
//                                       <button
//                                         onClick={() =>
//                                           handleReject(student.id, cIndex, mIndex)
//                                         }
//                                         className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                                       >
//                                         Reject
//                                       </button>
//                                     </>
//                                   ) : (
//                                     "-"
//                                   )}
//                                 </td>
//                               </tr>
//                             );
//                           })}
//                         </tbody>
//                       </table>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Transaction;
