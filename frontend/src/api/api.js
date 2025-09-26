// src/api/api.js
const API_URL = "http://localhost:5000/api"; // backend ka base url

// Services fetch
export const fetchServices = async () => {
  const res = await fetch(`${API_URL}/services`);
  return res.json();
};

// Projects fetch
export const fetchProjects = async () => {
  const res = await fetch(`${API_URL}/projects`);
  return res.json();
};

// Contact form submit
export const submitContact = async (formData) => {
  const res = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return res.json();
};
