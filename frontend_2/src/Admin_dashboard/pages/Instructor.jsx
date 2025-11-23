import React, { useEffect, useMemo, useState } from 'react';

// Configurable API URL
const INSTRUCTORS_API_URL = 'http://localhost:3000/instructors';

const emptyForm = {
  id: null,
  name: "",
  email: "",
  phone: "",
  specialization: "",
  image: "",
  bio: ""
};

const Instructors = () => {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [specFilter, setSpecFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch instructors from API
  const fetchInstructors = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(INSTRUCTORS_API_URL);
      if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
      const data = await response.json();
      const normalized = (Array.isArray(data) ? data : []).map((i, idx) => ({
        id: i.id ?? idx + 1,
        name: i.name ?? i.fullName ?? "",
        email: i.email ?? "",
        phone: i.phone ?? i.phoneNumber ?? "",
        specialization: i.specialization ?? i.speciality ?? "",
        image: i.image ?? i.avatar ?? "",
        bio: i.bio ?? i.about ?? ""
      }));
      setItems(normalized);
    } catch (e) {
      setError(e.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const specializations = useMemo(() => Array.from(new Set(items.map(i => i.specialization).filter(Boolean))), [items]);
  const nextId = useMemo(() => (items.length ? Math.max(...items.map(i => i.id)) + 1 : 1), [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(i => {
      const nameMatch = !q || i.name.toLowerCase().includes(q);
      const specMatch = specFilter === 'all' || i.specialization === specFilter;
      return nameMatch && specMatch;
    });
  }, [items, query, specFilter]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // Add Instructor
  const handleAdd = async () => {
    if (!form.name.trim() || !form.email.trim()) return;

    setLoading(true);
    setError("");
    try {
      const response = await fetch(INSTRUCTORS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error(`Failed to add: ${response.status}`);
      const newInstructor = await response.json();
      setItems(prev => [...prev, newInstructor]);
      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Start editing
  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({ ...item });
  };

  // Update Instructor
  const handleUpdate = async () => {
    if (editingId == null || !form.name.trim() || !form.email.trim()) return;

    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${INSTRUCTORS_API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error(`Failed to update: ${response.status}`);
      const updated = await response.json();
      setItems(prev => prev.map(i => (i.id === editingId ? updated : i)));
      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Instructor
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this instructor?")) return;

    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${INSTRUCTORS_API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(`Failed to delete: ${response.status}`);
      setItems(prev => prev.filter(i => i.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4 text-primary">
            <i className="fas fa-chalkboard-teacher me-2"></i>
            Instructors
          </h1>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="alert alert-info">Loading...</div>}

      <div className="row">
        {/* Left: List, Search, Filter */}
        <div className="col-md-7">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <div className="d-flex flex-column gap-2">
                <h5 className="mb-0">
                  <i className="fas fa-list me-2"></i>
                  Instructors List
                </h5>
                <div className="row g-2">
                  <div className="col-8">
                    <div className="input-group input-group-sm">
                      <span className="input-group-text"><i className="fas fa-search"></i></span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search by name"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-4">
                    <select
                      className="form-select form-select-sm"
                      value={specFilter}
                      onChange={(e) => setSpecFilter(e.target.value)}
                    >
                      <option value="all">All specializations</option>
                      {specializations.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {filtered.map(i => (
                  <div key={i.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="d-flex align-items-start">
                        {i.image ? (
                          <img src={i.image} alt={i.name} style={{ width: 56, height: 56, objectFit: 'cover' }} className="me-3 rounded-circle" />
                        ) : (
                          <div className="me-3 bg-light d-flex align-items-center justify-content-center rounded-circle" style={{ width: 56, height: 56 }}>
                            <i className="fas fa-user text-muted"></i>
                          </div>
                        )}
                        <div>
                          <div className="d-flex align-items-center gap-2">
                            <h6 className="mb-0">{i.name}</h6>
                            {i.specialization && (
                              <span className="badge bg-info text-dark">{i.specialization}</span>
                            )}
                          </div>
                          <small className="text-muted d-block">{i.email}</small>
                          {i.phone && (
                            <small className="text-muted d-block">{i.phone}</small>
                          )}
                          {i.bio && (
                            <p className="mt-2 mb-0 text-muted" style={{ fontSize: 13 }}>{i.bio}</p>
                          )}
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(i)}>
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(i.id)}>
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="list-group-item text-center text-muted">No instructors found</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Create / Edit Form */}
        <div className="col-md-5">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <i className="fas fa-pen me-2"></i>
                {editingId == null ? 'Add New Instructor' : `Edit Instructor #${editingId}`}
              </h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Full name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="name@example.com"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+251-9xx-xxxxxx"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Specialization</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.specialization}
                  onChange={(e) => handleChange('specialization', e.target.value)}
                  placeholder="Frontend / Backend / Fullstack"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.image}
                  onChange={(e) => handleChange('image', e.target.value)}
                  placeholder="assets/person_1.png"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Bio</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  placeholder="Brief bio"
                />
              </div>

              <div className="d-flex gap-2">
                {editingId == null ? (
                  <button className="btn btn-success" onClick={handleAdd}>
                    <i className="fas fa-plus me-2"></i>
                    Add Instructor
                  </button>
                ) : (
                  <>
                    <button className="btn btn-primary" onClick={handleUpdate}>
                      <i className="fas fa-save me-2"></i>
                      Update Instructor
                    </button>
                    <button className="btn btn-secondary" onClick={resetForm}>
                      <i className="fas fa-times me-2"></i>
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Instructors;
