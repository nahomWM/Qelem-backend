import { useEffect, useState } from "react";
import { Modal } from "../common/ui/modal/index";

const EditStudentModal = ({ isOpen, onClose, student, onSave }) => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    sex: "",
    course: "",
    registrationStatus: "",
    paymentStatus: "",
  });

  // Fill form when student changes
  useEffect(() => {
    if (student) {
      setForm({
        fullName: student.fullName || "",
        email: student.email || "",
        sex: student.sex || "",
        course: student.course || "",
        registrationStatus: student.registrationStatus || "",
        paymentStatus: student.paymentStatus || "",
      });
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // frontend only for now
    onSave?.({
      ...student,
      ...form,
    });

    onClose();
  };

  if (!student) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-2xl p-6"
    >
      <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
        Edit Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Full Name */}
        <div>
          <label className="label">Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        {/* Sex + Course */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="label">Sex</label>
            <select
              name="sex"
              value={form.sex}
              onChange={handleChange}
              className="input"
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div>
            <label className="label">Course</label>
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              className="input"
            >
              <option value="">Select course</option>
              <option>React</option>
              <option>Node.js</option>
              <option>Python</option>
              <option>Full Stack</option>
            </select>
          </div>
        </div>

        {/* Status */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="label">Registration Status</label>
            <select
              name="registrationStatus"
              value={form.registrationStatus}
              onChange={handleChange}
              className="input"
            >
              <option value="registered">Registered</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div>
            <label className="label">Payment Status</label>
            <select
              name="paymentStatus"
              value={form.paymentStatus}
              onChange={handleChange}
              className="input"
            >
              <option value="eligible">Eligible</option>
              <option value="not_eligible">Not Eligible</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn-primary"
          >
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditStudentModal;
