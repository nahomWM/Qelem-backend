const AssignmentFilter = ({ filter, setFilter }) => {
  return (
    <select
      className="p-2 bg-white shadow rounded-lg"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option>All</option>
      <option>Pending</option>
      <option>Reviewed</option>
    </select>
  );
};

export default AssignmentFilter;
