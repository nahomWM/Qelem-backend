import { useState } from "react";
import { Modal } from "../common/ui/modal/index";

const AddStudentModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    sex: "",
    course: "",
    progress: 0,
    registrationStatus: "pending",
    paymentStatus: "not_eligible",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // frontend only: generate a random id
    const newStudent = { ...form, id: Date.now(), paymentHistory: [] };
    onAdd?.(newStudent);
    onClose();
    setForm({
      fullName: "",
      email: "",
      sex: "",
      course: "",
      progress: 0,
      registrationStatus: "pending",
      paymentStatus: "not_eligible",
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
        Add New Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="label">Sex</label>
            <select
              name="sex"
              value={form.sex}
              onChange={handleChange}
              className="input"
              required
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
              required
            >
              <option value="">Select course</option>
              <option>React</option>
              <option>Python</option>
              <option>Node.js</option>
              <option>Full Stack</option>
            </select>
          </div>
        </div>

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

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Add Student
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddStudentModal;
