import React, { useState } from "react";

const Admin = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log("API Response:", data);
      if (data.success) {
        alert("✅ Data submitted successfully!");
        setFormData({ title: "", description: "" });
      } else {
        alert(data.error || "Submission failed");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 w-full max-w-lg border border-gray-100 hover:shadow-2xl transition">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Admin <span className="text-blue-600">Dashboard</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter title"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none transition"
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 h-32 resize-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none transition"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white py-3 rounded-lg font-semibold shadow-md transition"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default Admin;
