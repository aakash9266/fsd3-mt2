import { useState } from "react";
import { createComplaint } from "../services/complaint.service";

function ComplaintForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    category: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createComplaint(formData);

      alert("Complaint submitted successfully!");

      setFormData({
        studentName: "",
        rollNumber: "",
        email: "",
        category: "",
        location: "",
        description: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="complaint-form">
      <h2>Submit a Complaint</h2>

      <input
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={handleChange}
        required
      />

      <input
        name="rollNumber"
        placeholder="Roll Number"
        value={formData.rollNumber}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>
        <option>Classroom</option>
        <option>Laboratory</option>
        <option>Library</option>
        <option>Washroom</option>
        <option>Electricity</option>
        <option>Internet</option>
        <option>Other</option>
      </select>

      <input
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Describe your complaint"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit Complaint</button>
    </form>
  );
}

export default ComplaintForm;
