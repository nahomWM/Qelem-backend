import { useState } from "react";
import AssignmentFilter from "../../components/dashboard/instructor/AssignmentFilter";
import AssignmentsTable from "../../components/dashboard/instructor/AssignmentsTable";
// import ReviewModal from "../../components/dashboard/instructor/ReviewModal";
import { assignmentsData } from "../../assets/data/assignmentsData";
import ReviewModal from "../../components/dashboard/instructor/ReviewModal";

const AssignmentReview = () => {
  const [assignments, setAssignments] = useState(assignmentsData);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const openReviewModal = (assignment) => {
    setSelected(assignment);
  };

  const closeReviewModal = () => {
    setSelected(null);
  };

  const submitReview = (grade) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === selected.id
          ? { ...a, grade, status: "Reviewed" }
          : a
      )
    );

    closeReviewModal();
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.status === filter);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Assignment Review</h1>

      <AssignmentFilter filter={filter} setFilter={setFilter} />

      <AssignmentsTable
        assignments={filteredAssignments}
        onReview={openReviewModal}
      />

      <ReviewModal
        open={!!selected}
        assignment={selected}
        onClose={closeReviewModal}
        onSubmit={submitReview}
      />
    </div>
  );
};

export default AssignmentReview;
