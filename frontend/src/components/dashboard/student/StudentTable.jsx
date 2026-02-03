import { Eye, Edit, Trash2 } from "lucide-react";

const StudentsTable = ({ students, onViewDetails, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto  bg-white dark:bg-gray-900 shadow-md">
      <table className="w-full text-left table-auto">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Email</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Sex</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Course</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Progress</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Registration</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300">Payment</th>
            <th className="px-6 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr
              key={student.id}
              className="border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
            >
              <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{student.fullName}</td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.email}</td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.sex}</td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.course.name}</td>
              <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{student.progress}%</td>

              {/* Registration Badge */}
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    student.registrationStatus === "registered"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {student.registrationStatus.charAt(0).toUpperCase() + student.registrationStatus.slice(1)}
                </span>
              </td>

              {/* Payment Badge */}
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    student.paymentStatus === "eligible"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {student.paymentStatus === "eligible" ? "Eligible" : "Not Eligible"}
                </span>
              </td>

              {/* Action Buttons */}
              <td className="px-6 py-4 flex justify-end gap-2">
                <button
                  onClick={() => onViewDetails(student)}
                  className="p-2 bg-blue-100 rounded-lg text-blue-600 hover:bg-blue-200 transition"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => onEdit(student)}
                  className="p-2 bg-yellow-100 rounded-lg text-yellow-600 hover:bg-yellow-200 transition"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(student)}
                  className="p-2 bg-red-100 rounded-lg text-red-600 hover:bg-red-200 transition"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentsTable;
