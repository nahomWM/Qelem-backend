import { useState, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { Users, Clock, CheckCircle, Plus } from "lucide-react";

// Components
import StudentFilters from "../../components/dashboard/student/StudentFilters";
import StudentTable from "../../components/dashboard/student/StudentTable";
import StudentDetailsModal from "../../components/dashboard/student/StudentDetailsModal";
import EditStudentModal from "../../components/dashboard/student/EditStudentModal";
import ConfirmDeleteModal from "../../components/dashboard/student/ConfirmDeleteModal";
import AddStudentModal from "../../components/dashboard/student/AddStudentModal";
import { togglePaymentApproval } from "../../utils/payment";

const AdminManageStudents = () => {
  const { students, setStudents } = useOutletContext();

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const tabMatch = activeTab === "pending" 
        ? s.registrationStatus === "pending" 
        : s.registrationStatus === "registered";
      const searchMatch = s.fullName.toLowerCase().includes(search.toLowerCase()) ||
                          s.email.toLowerCase().includes(search.toLowerCase());
      const courseMatch = courseFilter === "all" || s.course.name === courseFilter;
      return tabMatch && searchMatch && courseMatch;
    });
  }, [students, search, courseFilter, activeTab]);

  /* ---------------- STATS CALCULATION ---------------- */
  const stats = {
    pending: students.filter(s => s.registrationStatus === "pending").length,
    registered: students.filter(s => s.registrationStatus === "registered").length,
  };

  const handleTogglePaymentApproval = (studentId, paymentId, approve) => {
    setStudents(togglePaymentApproval(students, studentId, paymentId, approve));
  };

  return (
    <div className="   max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Page Title & Primary Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Student Directory</h1>
          <p className="text-gray-500 mt-1">Manage enrollments, verify payments, and update records.</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/25 active:scale-95"
        >
          <Plus size={20} />
          Add New Student
        </button>
      </div>
   {/* Custom Tabs */}
          <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab("pending")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === "pending" 
                ? "bg-white dark:bg-gray-700 text-blue-600 shadow-sm" 
                : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Clock size={16} />
              Pending Regstration
              <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[10px] ${activeTab === 'pending' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                {stats.pending}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("registered")}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === "registered" 
                ? "bg-white dark:bg-gray-700 text-blue-600 shadow-sm" 
                : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <CheckCircle size={16} />
              Registered
              <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[10px] ${activeTab === 'registered' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                {stats.registered}
              </span>
            </button>
          </div>
     
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Integrated Filters Component */}
          <StudentFilters
            search={search}
            setSearch={setSearch}
            courseFilter={courseFilter}
            setCourseFilter={setCourseFilter}
          />
      </div>

      {/* 3. Main Data Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <StudentTable
          students={filteredStudents}
          onViewDetails={(s) => { setSelectedStudent(s); setDetailsOpen(true); }}
          onEdit={(s) => { setSelectedStudent(s); setEditOpen(true); }}
          onDelete={(s) => { setSelectedStudent(s); setDeleteOpen(true); }}
        />
        
        {filteredStudents.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-full mb-4">
              <Users className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">No students found</h3>
            <p className="text-gray-500 mt-1 max-w-xs">We couldn't find any students matching your current filters.</p>
          </div>
        )}
      </div>

      {/* 4. Modals Layer */}
      <StudentDetailsModal
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        student={selectedStudent}
        onTogglePaymentApproval={handleTogglePaymentApproval}
      />
      <EditStudentModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        student={selectedStudent}
      />
      <ConfirmDeleteModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />
      <AddStudentModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
      />
    </div>
  );
};

export default AdminManageStudents;