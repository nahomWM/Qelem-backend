import { useState } from "react";

const ReviewModal = ({ open, assignment, onClose, onSubmit }) => {
  const [grade, setGrade] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px] space-y-4">
        <h2 className="text-xl font-semibold">
          Review Assignment
        </h2>

        <p className="text-gray-700">
          <b>{assignment.studentName}</b> — {assignment.title}
        </p>

        <input
          type="text"
          placeholder="Enter Grade (A, B+, C-...)"
          className="w-full p-2 border rounded-lg"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-gray-300 rounded"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-green-600 text-white rounded"
            onClick={() => onSubmit(grade)}
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
