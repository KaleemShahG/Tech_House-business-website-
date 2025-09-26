import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Check if user is logged in (for example, by checking token in localStorage)
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to send a message.");
      navigate("/login");
      return;
    }
    try {
      const response = await fetch("http://localhost:5000/api/contact/conts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log("API Response:", data);
      if (data.success) {
        alert("✅ Thank you! We’ll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(data.error || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-blue-50 via-white to-purple-50 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Get in <span className="text-blue-600">Touch</span>
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto lg:mx-0">
            Have a question, project idea, or want to collaborate? 
            Fill out the form, and we’ll connect with you shortly.
          </p>
          <ul className="text-gray-700 space-y-4">
            <li className="flex items-center gap-2 justify-center lg:justify-start">
              📍 <span className="font-semibold">Address:</span> Karachi, Pakistan
            </li>
            <li className="flex items-center gap-2 justify-center lg:justify-start">
              📞 <span className="font-semibold">Phone:</span> +92 300 1234567
            </li>
            <li className="flex items-center gap-2 justify-center lg:justify-start">
              📧 <span className="font-semibold">Email:</span> info@business.com
            </li>
          </ul>
        </div>

        {/* Right Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 space-y-6 border border-gray-100 hover:shadow-2xl transition duration-300"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border rounded-lg focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border rounded-lg focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 border rounded-lg focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition"
              placeholder="Write your message..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
          >
            Send Message ✉️
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
