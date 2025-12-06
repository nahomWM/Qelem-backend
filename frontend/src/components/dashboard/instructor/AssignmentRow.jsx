const AssignmentRow = ({ assignment, onReview }) => {
  return (
    <tr className="border-b hover:bg-gray-50 transition">
      <td className="p-3 font-medium">{assignment.studentName}</td>
      <td className="p-3">{assignment.title}</td>
      <td className="p-3">Term {assignment.term}</td>
      <td className="p-3">{assignment.submittedAt}</td>

      <td className="p-3">
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            assignment.status === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {assignment.status}
        </span>
      </td>

      <td className="p-3 flex gap-3">
        <a
          href={assignment.fileUrl}
          className="px-3 py-1 bg-blue-500 text-white rounded-md text-sm"
        >
          View
        </a>

        {assignment.status === "Pending" ? (
          <button
            className="px-3 py-1 bg-green-600 text-white rounded-md text-sm"
            onClick={() => onReview(assignment)}
          >
            Review
          </button>
        ) : (
          <span className="text-sm text-gray-600">
            Grade: {assignment.grade}
          </span>
        )}
      </td>
    </tr>
  );
};

export default AssignmentRow;
