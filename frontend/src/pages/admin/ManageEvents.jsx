import React, { useEffect, useState } from "react";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null); // Track editing

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    locationType: "",
    image: "",
    category: "",
  });

  const token = localStorage.getItem("token"); // admin token

  // 🔹 Fetch events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://qelem-backend.onrender.com/api/events"
        );
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Failed to fetch events", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // 🔹 Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      const res = await fetch(
        `https://qelem-backend.onrender.com/api/events/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Delete failed");
      setEvents(events.filter((e) => e.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // 🔹 Add or Update Event
  const handleSaveEvent = async () => {
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `https://qelem-backend.onrender.com/api/events/${editingId}`
      : "https://qelem-backend.onrender.com/api/events";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save event");
      const savedEvent = await res.json();
      const eventWithId = { ...savedEvent, id: savedEvent._id };

      if (editingId) {
        // Update local state
        setEvents(
          events.map((e) => (e.id === editingId ? eventWithId : e))
        );
      } else {
        setEvents([...events, eventWithId]);
      }

      // Reset form
      setFormData({
        name: "",
        description: "",
        date: "",
        time: "",
        locationType: "",
        image: "",
        category: "",
      });
      setIsAdding(false);
      setEditingId(null);
    } catch (error) {
      console.error(error);
    }
  };

  // 🔹 Start editing
  const handleEdit = (event) => {
    setFormData({
      name: event.name,
      description: event.description,
      date: event.date.split("T")[0], // Format for input type="date"
      time: event.time,
      locationType: event.locationType,
      image: event.image,
      category: event.category,
    });
    setEditingId(event.id);
    setIsAdding(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Manage Events</h2>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search event..."
            className="px-4 py-2 rounded-lg border bg-white shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => {
              setIsAdding(true);
              setEditingId(null);
              setFormData({
                name: "",
                description: "",
                date: "",
                time: "",
                locationType: "",
                image: "",
                category: "",
              });
            }}
            className="px-4 py-2 bg-[#0B4E4E] text-white rounded-lg hover:bg-[#093f3f]"
          >
            Add Event
          </button>
        </div>
      </div>

      {/* Add / Edit Event Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? "Edit Event" : "Add New Event"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Event Name"
              className="border p-3 rounded-lg"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="date"
              className="border p-3 rounded-lg"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
            <input
              type="time"
              className="border p-3 rounded-lg"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Location Type"
              className="border p-3 rounded-lg"
              value={formData.locationType}
              onChange={(e) =>
                setFormData({ ...formData, locationType: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Category"
              className="border p-3 rounded-lg"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Image URL"
              className="border p-3 rounded-lg"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              className="border p-3 rounded-lg col-span-2"
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSaveEvent}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              {editingId ? "Update Event" : "Add Event"}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
              }}
              className="bg-gray-300 px-5 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Event Cards */}
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events
          .filter((ev) =>
            ev.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((ev) => (
            <div
              key={ev.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg">{ev.name}</h3>
              <div className="mt-2 text-sm text-gray-600">
                <span className="font-semibold">Date:</span>{" "}
                {new Date(ev.date).toLocaleDateString()}
              </div>
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Time:</span> {ev.time}
              </div>
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Location:</span> {ev.locationType}
              </div>
              <div className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    ev.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {ev.status || "upcoming"}
                </span>
              </div>

              {/* Actions */}
              <div className="mt-4 flex justify-end gap-3">
                <button
                  onClick={() => handleEdit(ev)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(ev.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>
     )}

      {!loading && events.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No events available.</p>
      )}
    </div>
  );
};

export default ManageEvents;
