import { useState, useMemo, useEffect } from "react";
import { useUser } from "../../context/UserContext";
import { Users, Clock, CheckCircle, Plus } from "lucide-react";

// Components
import StudentFilters from "../../components/dashboard/student/StudentFilters";
import StudentTable from "../../components/dashboard/student/StudentTable";
import StudentDetailsModal from "../../components/dashboard/student/StudentDetailsModal";
import EditStudentModal from "../../components/dashboard/student/EditStudentModal";
import ConfirmDeleteModal from "../../components/dashboard/student/ConfirmDeleteModal";
import AddStudentModal from "../../components/dashboard/student/AddStudentModal";
import { togglePaymentApproval } from "../../utils/payment";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const AdminManageStudents = () => {
  const { token } = useUser();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  // Fetch students from backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://qelem-backend.onrender.com/api/admin/users?role=student", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch students");
        }

              // FILTER instructor
      const studentOnly = data.filter(
        (user) => user.role === "student"
      );

        // Map backend to frontend format
        const formatted = studentOnly.map((u) => ({
          id: u._id,
          fullName: `${u.firstName} ${u.lastName}`,
          email: u.email,
          phoneNumber: u.phoneNumber,
          educationLevel: u.educationLevel,
          registrationStatus: u.status, // pending / registered
          course: u.course || { name: "N/A", id: "" },
          payments: u.payments || [],
        }));

        setStudents(formatted);
      } catch (err) {
        console.error("❌ Fetch students error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [token]);

  // Filtered students
  const filteredStudents = useMemo(() => {
    if (!students) return [];
    return students.filter((s) => {
      const tabMatch =
        activeTab === "pending"
          ? s.registrationStatus === "pending"
          : s.registrationStatus === "registered";
      const searchMatch =
        s.fullName.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase());
      const courseMatch = courseFilter === "all" || s.course.name === courseFilter;
      return tabMatch && searchMatch && courseMatch;
    });
  }, [students, search, courseFilter, activeTab]);

  // Stats safely
  const stats = {
    pending: students?.filter((s) => s.registrationStatus === "pending").length || 0,
    registered: students?.filter((s) => s.registrationStatus === "registered").length || 0,
  };

  const handleTogglePaymentApproval = (studentId, paymentId, approve) => {
    setStudents(togglePaymentApproval(students, studentId, paymentId, approve));
  };

  // if (loading) return <div className="p-6">Loading students...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

  return (
    <div className="max-w-[1600px] mx-auto space-y-8">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Student Directory</h1>
          <p className="text-gray-500 mt-1">
            Manage enrollments, verify payments, and update records.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold"
        >
          <Plus size={20} /> Add New Student
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-gray-100 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("pending")}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold ${
            activeTab === "pending" ? "bg-white text-blue-600" : "text-gray-500"
          }`}
        >
          <Clock size={16} /> Pending Registration
          <span className="ml-1 px-1.5 py-0.5 rounded-md text-[10px] bg-blue-100 text-blue-600">
            {stats.pending}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("registered")}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold ${
            activeTab === "registered" ? "bg-white text-blue-600" : "text-gray-500"
          }`}
        >
          <CheckCircle size={16} /> Registered
          <span className="ml-1 px-1.5 py-0.5 rounded-md text-[10px] bg-blue-100 text-blue-600">
            {stats.registered}
          </span>
        </button>
      </div>

      {/* Filters */}
      <StudentFilters
        search={search}
        setSearch={setSearch}
        courseFilter={courseFilter}
        setCourseFilter={setCourseFilter}
      />

     {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
        <StudentTable
          students={filteredStudents}
          onViewDetails={(s) => { setSelectedStudent(s); setDetailsOpen(true); }}
          onEdit={(s) => { setSelectedStudent(s); setEditOpen(true); }}
          onDelete={(s) => { setSelectedStudent(s); setDeleteOpen(true); }}
        />
    )}

      {/* Modals */}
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
