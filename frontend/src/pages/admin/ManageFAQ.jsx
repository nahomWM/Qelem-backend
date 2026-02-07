import React, { useEffect, useState } from "react";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import Spinner from "../../components/dashboard/skeleton/Spinner";

const ManageFAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    category: "",
  });

  // Fetch FAQs
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://qelem-backend.onrender.com/api/faqs");
        const data = await res.json();
        if (!res.ok) throw new Error("Failed to fetch FAQs");
        setFaqs(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQs();
  }, []);

  // Delete FAQ
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this FAQ?")) return;

    try {
      const res = await fetch(
        `https://qelem-backend.onrender.com/api/faqs/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to delete FAQ");
      setFaqs((prev) => prev.filter((f) => f._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // Add or Update FAQ
  const handleSave = async () => {
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId
        ? `https://qelem-backend.onrender.com/api/faqs/${editingId}`
        : "https://qelem-backend.onrender.com/api/faqs";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save FAQ");

      if (editingId) {
        setFaqs((prev) => prev.map((f) => (f._id === editingId ? data : f)));
      } else {
        setFaqs((prev) => [data, ...prev]);
      }

      setFormData({ question: "", answer: "", category: "" });
      setIsAdding(false);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // Start editing
  const handleEdit = (faq) => {
    setFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
    });
    setEditingId(faq._id);
    setIsAdding(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage FAQs</h1>
        <button
          onClick={() => {
            setIsAdding(true);
            setEditingId(null);
            setFormData({ question: "", answer: "", category: "" });
          }}
          className="flex items-center gap-2 bg-[#0B4E4E] text-white px-5 py-2 rounded-xl hover:bg-[#093f3f]"
        >
          <PlusCircle className="w-5 h-5" /> Add FAQ
        </button>
      </div>

      {/* Add/Edit Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 border">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? "Edit FAQ" : "Add New FAQ"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Question"
              className="border p-3 rounded-lg col-span-2"
              value={formData.question}
              onChange={(e) =>
                setFormData({ ...formData, question: e.target.value })
              }
            />
            <textarea
              placeholder="Answer"
              className="border p-3 rounded-lg col-span-2"
              rows={3}
              value={formData.answer}
              onChange={(e) =>
                setFormData({ ...formData, answer: e.target.value })
              }
           
            />
            <input
              type="text"
              placeholder="Category"
              className="border p-3 rounded-lg col-span-2"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              {editingId ? "Update FAQ" : "Add FAQ"}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
                setFormData({ question: "", answer: "", category: "" });
              }}
              className="bg-gray-300 px-5 py-2 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* FAQ List */}
      {loading ? (
        <div className="py-16 flex justify-center items-center">
          <Spinner size={12} /> {/* size in Tailwind units (w-12 h-12) */}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {faqs.map((faq) => (
          <div
            key={faq._id}
            className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
            <p className="text-gray-700 text-sm mb-2">{faq.answer}</p>
            <p className="text-gray-500 text-xs mb-3">
              Category: {faq.category}
            </p>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => handleEdit(faq)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>

              <button
                onClick={() => handleDelete(faq._id)}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
      {/* Empty */}
      {!loading && faqs.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No FAQs available.
        </p>
      )}
    </div>
  );
};

export default ManageFAQ;
