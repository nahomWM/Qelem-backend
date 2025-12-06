import AssignmentRow from "./AssignmentRow";

const AssignmentsTable = ({ assignments, onReview }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-x-auto">
      <table className="w-full text-left min-w-[900px]">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-3">Student</th>
            <th className="p-3">Assignment</th>
            <th className="p-3">Term</th>
            <th className="p-3">Submitted</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((item) => (
            <AssignmentRow
              key={item.id}
              assignment={item}
              onReview={onReview}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignmentsTable;
