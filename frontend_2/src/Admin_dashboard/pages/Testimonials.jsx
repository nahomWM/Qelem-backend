import React, { useEffect, useMemo, useState } from "react";

// adjust baseURL according to your backend
const API_BASE = "http://localhost:3000/testimonies";

const emptyForm = {
  id: null,
  image: "",
  name: "",
  comment: "",
  position: "",
  style: "normal",
};

const Testimonials = () => {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch testimonies from backend
  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_BASE);
        if (!res.ok) throw new Error("Failed to fetch testimonials");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Error fetching testimonials:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((t) => t.name.toLowerCase().includes(q));
  }, [items, query]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // ✅ Add
  const handleAdd = async () => {
    if (!form.name.trim()) return;
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add testimony");
      const newItem = await res.json();
      setItems((prev) => [...prev, newItem]);
      resetForm();
    } catch (err) {
      console.error("Error adding testimony:", err);
    }
  };

  // ✅ Start edit
  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({ ...item });
  };

  // ✅ Update
  const handleUpdate = async () => {
    if (editingId == null) return;
    try {
      const res = await fetch(`${API_BASE}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to update testimony");
      const updated = await res.json();
      setItems((prev) =>
        prev.map((i) => (i.id === editingId ? updated : i))
      );
      resetForm();
    } catch (err) {
      console.error("Error updating testimony:", err);
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete testimony");
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      console.error("Error deleting testimony:", err);
    }
  };

  const styleBadge = (style) => {
    if (style === "highlight") return "badge bg-warning text-dark";
    return "badge bg-secondary";
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4 text-primary">
            <i className="fas fa-comment-dots me-2"></i>
            Testimonials
          </h1>
        </div>
      </div>

      <div className="row">
        {/* Left: List & Search */}
        <div className="col-md-7">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <div className="d-flex flex-column gap-2">
                <h5 className="mb-0">
                  <i className="fas fa-users me-2"></i>
                  Testimonies List
                </h5>
                <div className="input-group input-group-sm">
                  <span className="input-group-text">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              {loading ? (
                <div className="p-3 text-center text-muted">Loading...</div>
              ) : (
                <div className="list-group list-group-flush">
                  {filtered.map((t) => (
                    <div key={t.id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="d-flex align-items-start">
                          {t.image ? (
                            <img
                              src={t.image}
                              alt={t.name}
                              style={{
                                width: 56,
                                height: 56,
                                objectFit: "cover",
                              }}
                              className="me-3 rounded-circle"
                            />
                          ) : (
                            <div
                              className="me-3 bg-light d-flex align-items-center justify-content-center rounded-circle"
                              style={{ width: 56, height: 56 }}
                            >
                              <i className="fas fa-user text-muted"></i>
                            </div>
                          )}
                          <div>
                            <div className="d-flex align-items-center gap-2">
                              <h6 className="mb-0">{t.name}</h6>
                              <span className={styleBadge(t.style)}>
                                {t.style}
                              </span>
                            </div>
                            <small className="text-muted">{t.position}</small>
                            {t.comment && (
                              <p
                                className="mt-2 mb-0 text-muted"
                                style={{ fontSize: 13 }}
                              >
                                {t.comment}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => startEdit(t)}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(t.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <div className="list-group-item text-center text-muted">
                      No testimonies found
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Create / Edit Form */}
        <div className="col-md-5">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <i className="fas fa-pen me-2"></i>
                {editingId == null
                  ? "Add New Testimony"
                  : `Edit Testimony #${editingId}`}
              </h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Full name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Position</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.position}
                  onChange={(e) => handleChange("position", e.target.value)}
                  placeholder="e.g., Strategy Director"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Style</label>
                <select
                  className="form-select"
                  value={form.style}
                  onChange={(e) => handleChange("style", e.target.value)}
                >
                  <option value="normal">normal</option>
                  <option value="highlight">highlight</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.image}
                  onChange={(e) => handleChange("image", e.target.value)}
                  placeholder="assets/person_1.png"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Comment</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.comment}
                  onChange={(e) => handleChange("comment", e.target.value)}
                  placeholder="Testimony comment"
                />
              </div>

              <div className="d-flex gap-2">
                {editingId == null ? (
                  <button className="btn btn-success" onClick={handleAdd}>
                    <i className="fas fa-plus me-2"></i>
                    Add Testimony
                  </button>
                ) : (
                  <>
                    <button className="btn btn-primary" onClick={handleUpdate}>
                      <i className="fas fa-save me-2"></i>
                      Update Testimony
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

export default Testimonials;
