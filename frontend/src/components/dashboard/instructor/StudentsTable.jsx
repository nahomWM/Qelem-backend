import StudentRow from "./StudentRow";

const StudentsTable = ({ students }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-x-auto">
      <table className="w-full text-left min-w-[900px]">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-3">Name</th>
            <th className="p-3">Course</th>
            <th className="p-3">Term</th>
            <th className="p-3">Progress</th>
            <th className="p-3">Pending</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow key={student.id} student={student} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentsTable;
