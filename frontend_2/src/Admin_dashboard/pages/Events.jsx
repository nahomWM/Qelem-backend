import React, { useEffect, useMemo, useState } from 'react';

const API_URL = "http://localhost:5000/events"; // update with your backend endpoint

const emptyForm = {
  id: null,
  name: "",
  type: "",
  date: { month: "", day: "", year: "" },
  description: "",
  time: "",
  prize: "",
  certification: "",
  image: ""
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  // Load events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Filtering
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;
    return events.filter(e => e.name.toLowerCase().includes(q));
  }, [events, query]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleChange = (field, value) => {
    if (field.startsWith("date.")) {
      const key = field.split(".")[1];
      setForm(prev => ({ ...prev, date: { ...prev.date, [key]: value } }));
    } else {
      setForm(prev => ({ ...prev, [field]: value }));
    }
  };

  // Add event (POST)
  const handleAdd = async () => {
    if (!form.name.trim()) return;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const newEvent = await res.json();
      setEvents(prev => [...prev, newEvent]);
      resetForm();
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  // Edit event (fill form)
  const startEdit = (eventItem) => {
    setEditingId(eventItem._id || eventItem.id);
    setForm({
      ...eventItem,
      date: {
        month: eventItem.date?.month || "",
        day: String(eventItem.date?.day || ""),
        year: String(eventItem.date?.year || ""),
      },
    });
  };

  // Update event (PUT)
  const handleUpdate = async () => {
    if (!form.name.trim() || editingId == null) return;
    try {
      const res = await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const updated = await res.json();
      setEvents(prev =>
        prev.map(e => (e._id === updated._id ? updated : e))
      );
      resetForm();
    } catch (err) {
      console.error("Error updating event:", err);
    }
  };

  // Delete event (DELETE)
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setEvents(prev => prev.filter(e => e._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4 text-primary">
            <i className="fas fa-calendar-alt me-2"></i>
            Events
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
                  <i className="fas fa-list me-2"></i>
                  Events List
                </h5>
                <div className="input-group input-group-sm">
                  <span className="input-group-text">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by event name"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              {loading ? (
                <p className="text-muted text-center my-3">Loading events...</p>
              ) : (
                <div className="list-group list-group-flush">
                  {filtered.map(e => (
                    <div key={e._id || e.id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="d-flex align-items-start">
                          {e.image ? (
                            <img
                              src={e.image}
                              alt={e.name}
                              style={{ width: 56, height: 56, objectFit: "cover" }}
                              className="me-3 rounded"
                            />
                          ) : (
                            <div
                              className="me-3 bg-light d-flex align-items-center justify-content-center rounded"
                              style={{ width: 56, height: 56 }}
                            >
                              <i className="fas fa-image text-muted"></i>
                            </div>
                          )}
                          <div>
                            <h6 className="mb-1">{e.name}</h6>
                            <small className="text-muted d-block">{e.type}</small>
                            <small className="text-muted">
                              {e.date?.month} {e.date?.day}, {e.date?.year} • {e.time}
                            </small>
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => startEdit(e)}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(e._id || e.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                      {e.description && (
                        <p className="mt-2 mb-0 text-muted" style={{ fontSize: 13 }}>
                          {e.description}
                        </p>
                      )}
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <div className="list-group-item text-center text-muted">
                      No events found
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Create / Edit */}
        <div className="col-md-5">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <i className="fas fa-pen me-2"></i>
                {editingId == null ? "Add New Event" : `Edit Event #${editingId}`}
              </h5>
            </div>
            <div className="card-body">
              {/* Form Fields */}
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Event name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Type</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.type}
                  onChange={(e) => handleChange("type", e.target.value)}
                  placeholder="e.g., FrontEnd Web Application"
                />
              </div>
              <div className="row g-2 mb-3">
                <div className="col-4">
                  <label className="form-label">Month</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.date.month}
                    onChange={(e) => handleChange("date.month", e.target.value)}
                    placeholder="Jan"
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Day</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.date.day}
                    onChange={(e) => handleChange("date.day", e.target.value)}
                    placeholder="1"
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Year</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.date.year}
                    onChange={(e) => handleChange("date.year", e.target.value)}
                    placeholder="2025"
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Time</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.time}
                  onChange={(e) => handleChange("time", e.target.value)}
                  placeholder="9:00 AM - 3:00 PM"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Prize</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.prize}
                  onChange={(e) => handleChange("prize", e.target.value)}
                  placeholder="1st, 2nd, 3rd prizes"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Certification</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.certification}
                  onChange={(e) => handleChange("certification", e.target.value)}
                  placeholder="Certification of participation"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.image}
                  onChange={(e) => handleChange("image", e.target.value)}
                  placeholder="assets/fe_hackaton.png"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Event description"
                />
              </div>

              <div className="d-flex gap-2">
                {editingId == null ? (
                  <button className="btn btn-success" onClick={handleAdd}>
                    <i className="fas fa-plus me-2"></i>
                    Add Event
                  </button>
                ) : (
                  <>
                    <button className="btn btn-primary" onClick={handleUpdate}>
                      <i className="fas fa-save me-2"></i>
                      Update Event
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

export default Events;
