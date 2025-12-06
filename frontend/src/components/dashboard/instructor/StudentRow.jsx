const StudentRow = ({ student }) => {
  return (
    <tr className="border-b hover:bg-gray-50 transition">
      <td className="p-3 font-medium">{student.name}</td>
      <td className="p-3">{student.course}</td>
      <td className="p-3">
        Term {student.currentTerm} / {student.totalTerms}
      </td>
      <td className="p-3">{student.progress}%</td>

      <td className="p-3">
        A:{student.assignmentsPending} / P:{student.projectsPending}
      </td>

      <td className="p-3">
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            student.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {student.status}
        </span>
      </td>

      <td className="p-3 flex gap-2">
        <button className="px-3 py-1 bg-blue-500 text-white rounded-md text-sm">
          View
        </button>
        <button className="px-3 py-1 bg-yellow-500 text-white rounded-md text-sm">
          Unlock Term
        </button>
      </td>
    </tr>
  );
};

export default StudentRow;
