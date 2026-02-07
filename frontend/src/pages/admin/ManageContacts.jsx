import React, { useState, useEffect } from "react";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null); // Track editing contact

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    type: "",
    value: "",
  });

  // 🔹 Fetch contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://qelem-backend.onrender.com/api/contacts");
        const data = await res.json();
        if (!res.ok) throw new Error("Failed to fetch contacts");
        setContacts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // 🔹 Delete contact
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this contact?")) return;

    try {
      const res = await fetch(
        `https://qelem-backend.onrender.com/api/contacts/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to delete contact");
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Add contact
  const handleAdd = async () => {
    try {
      const res = await fetch(
        "https://qelem-backend.onrender.com/api/contacts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add contact");

      setContacts((prev) => [...prev, data]);
      setFormData({ type: "", value: "" });
      setIsAdding(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 🔹 Update contact
  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `https://qelem-backend.onrender.com/api/contacts/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update contact");

      setContacts((prev) =>
        prev.map((c) => (c._id === editingId ? data : c))
      );
      setFormData({ type: "", value: "" });
      setEditingId(null);
      setIsAdding(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 🔹 Start editing
  const startEditing = (contact) => {
    setEditingId(contact._id);
    setFormData({ type: contact.type, value: contact.value });
    setIsAdding(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Contacts</h1>
        <button
          onClick={() => {
            setIsAdding(true);
            setEditingId(null);
            setFormData({ type: "", value: "" });
          }}
          className="flex items-center gap-2 bg-[#0B4E4E] text-white px-5 py-2 rounded-xl hover:bg-[#093f3f]"
        >
          <PlusCircle className="w-5 h-5" /> Add Contact
        </button>
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? "Edit Contact" : "Add New Contact"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Type (e.g., Email, Phone)"
              className="border p-3 rounded-lg"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Value (e.g., example@mail.com)"
              className="border p-3 rounded-lg"
              value={formData.value}
              onChange={(e) =>
                setFormData({ ...formData, value: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={editingId ? handleUpdate : handleAdd}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              {editingId ? "Update" : "Add"}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
                setFormData({ type: "", value: "" });
              }}
              className="bg-gray-300 px-5 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Contact List */}
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((c) => (
          <div
            key={c._id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-lg">{c.type}</h3>
            <p className="mt-2 text-gray-600">{c.value}</p>

            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={() => startEditing(c)}
                className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600 flex items-center gap-1"
              >
                <Pencil size={16} /> Edit
              </button>
              <button
                onClick={() => handleDelete(c._id)}
                className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 flex items-center gap-1"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {!loading && contacts.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No contacts available.</p>
      )}
    </div>
  );
};

export default ManageContacts;
