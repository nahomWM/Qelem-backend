import React, { useState } from "react";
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

    const { theme } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    // Example fetch to backend
    // await fetch("http://localhost:5000/contact", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(formData),
    // });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div>

    <Page_Title description={"Have questions or need support? We're here to help. Reach out to us for assistance with courses, technical issues, partnerships, or general inquiries."} title={"Contact Us"} />
    <div className="lg:px-20 py-20">
  <div className=" mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

    {/*  LEFT: CONTACT FORM */}
    <form
      onSubmit={handleSubmit}
      className="md:mt-[-150px] contact  w-full rounded-2xl md:shadow-2xl bg-white p-3 lg:p-12 space-y-8"
    >
      <h2 className="text-3xl font-bold "  style={{color: theme.colors.heading}}>Send Us a Message</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e] lg:col-span-2"
        />
      </div>

      <textarea
        name="message"
        placeholder="Your Message..."
        value={formData.message}
        onChange={handleChange}
        required
        rows="6"
        className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-[#0b4e4e]"
      />

      <button
        type="submit"
        className="w-full text-white py-4 rounded-lg font-semibold transition" style={{background: theme.colors.primary}}
      >
        Send Message
      </button>
    </form>

   <div className="space-y-6">

      {/*  Phone Card */}
      <div className="rounded-2xl shadow-lg p-6 bg-white flex items-center gap-4">
        <div className="w-14 h-14 flex items-center justify-center rounded-full  text-white" style={{color: theme.colors.primary}}>
          <Phone size={26} />
        </div>
        <div>
          <h4 className="font-bold text-lg " style={{color: theme.colors.primary}}>Phone</h4>
          <p className="text-gray-600">+251 989 05 47 67</p>
          <p className="text-gray-600">+251 989 05 47 68</p>
        </div>
      </div>

      {/*  Email Card */}
      <div className="rounded-2xl shadow-lg p-6 bg-white flex items-center gap-4">
        <div className="w-14 h-14 flex items-center justify-center rounded-full  text-white" style={{color: theme.colors.primary}}>
          <Mail size={26} />
        </div>
        <div>
          <h4 className="font-bold text-lg " style={{color: theme.colors.primary}}>Email</h4>
          <p className="text-gray-600">qeleminfo@gmail.com</p>
          <p className="text-gray-600">qelemcontact@gmail.com</p>
        </div>
      </div>

      {/*  Telegram Card */}
      <div className="rounded-2xl shadow-lg p-6 bg-white flex items-center gap-4">
        <div className="w-14 h-14 flex items-center justify-center rounded-full  text-white" style={{color: theme.colors.primary}}>
          <Send size={26} />
        </div>
        <div>
          <h4 className="font-bold text-lg " style={{color: theme.colors.primary}}>Telegram</h4>
          <p className="text-gray-600">@QelemTech</p>
        </div>
      </div>

    </div>


  </div>
</div>

    </div>
  );
};

export default Contact;
