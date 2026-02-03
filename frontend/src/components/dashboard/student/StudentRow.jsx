const StudentRow = ({ student, onView, onDelete }) => {
  return (
    <tr className="border-t hover:bg-gray-50">
      <td>{student.fullName}</td>
      <td>{student.email}</td>
      <td>{student.sex}</td>
      <td>{student.course}</td>
      <td>
        <div className="w-24 bg-gray-200 rounded">
          <div
            className="bg-green-600 h-2 rounded"
            style={{ width: `${student.progress}%` }}
          />
        </div>
      </td>
      <td>
        <span className="badge">{student.registrationStatus}</span>
      </td>
      <td>
        <span className="badge">{student.paymentStatus}</span>
      </td>
      <td className="text-right flex gap-2 justify-end">
        <button onClick={() => onView(student)}>View</button>
        <button>Reset Password</button>
        <button onClick={() => onDelete(student.id)}>Delete</button>
      </td>
    </tr>
  );
};

export default StudentRow;
