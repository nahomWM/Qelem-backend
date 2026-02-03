import { Plus, Search } from "lucide-react";
import AddStudentModal from "./AddStudentModal";
import { useState } from "react";

const StudentsHeader = ({ onAdd, onSearch }) => {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {/* LEFT: Title */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Student Management
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Manage students, payments, and course progress
        </p>
      </div>

      {/* RIGHT: Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
       
        {/* Add Student Button */}
        <button
          onClick={() => setAddOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Add Student
        </button>

        {/* Add Student Modal */}
        <AddStudentModal
          isOpen={addOpen}
          onClose={() => setAddOpen(false)}
          onAdd={onAdd} // Parent handles the actual add
        />
      </div>
    </div>
  );
};

export default StudentsHeader;
