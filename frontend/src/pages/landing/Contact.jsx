import React, { useState, useEffect } from "react";
import Page_Title from "../../components/landing/Page_Title";
import { Phone, Mail, Send } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [contacts, setContacts] = useState([]);
  const { theme } = useTheme();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await fetch(
          "https://qelem-backend.onrender.com/api/contacts"
        );
        const data = await res.json();
        if (!res.ok) throw new Error("Failed to fetch contacts");
        setContacts(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchContacts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "https://qelem-backend.onrender.com/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      if (!res.ok) throw new Error("Failed to submit message");
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      alert(err.message);
    }
  };

  const getIcon = (type) => {
    switch (type.toLowerCase()) {
      case "phone":
        return <Phone />;
      case "email":
        return <Mail />;
      default:
        return <Send />;
    }
  };

  return (
  <section className="relative bg-white">
    <Page_Title
      title="Contact Us"
      description="Have questions or need support? Reach out to our team and we’ll get back to you shortly."
    />

    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* LEFT: Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.length > 0 ? (
            contacts.map((c) => (
              <div
                key={c._id}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${theme.colors.primary}20`, color: theme.colors.primary }}
                >
                  {getIcon(c.type)}
                </div>

                <h4 className="text-gray-900 font-semibold text-lg mb-1">
                  {c.type}
                </h4>
                <p className="text-gray-600 text-sm break-words">
                  {c.value}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No contact information available.</p>
          )}
        </div>

        {/* RIGHT: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:bg-white lg:border border-gray-200 lg:rounded-2xl lg:p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
        >
          <h3 className="text-2xl font-bold text-gray-900">
            Send us a message
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2"
              style={{ focusRingColor: theme.colors.primary }}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 md:col-span-2 focus:outline-none focus:ring-2"
            />
          </div>

          <textarea
            name="message"
            rows="5"
            placeholder="Your message..."
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2"
          />

          <button
            type="submit"
            className="w-full py-4 rounded-lg font-semibold text-white transition hover:scale-[1.02]"
            style={{ backgroundColor: theme.colors.primary }}
          >
            Send Message →
          </button>
        </form>

      </div>
    </div>
  </section>
);
};

export default Contact;
