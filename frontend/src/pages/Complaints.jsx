import { useEffect, useState } from "react";
import { getComplaints } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    getComplaints()
      .then((res) => setComplaints(res.data))
      .catch(console.error);
  }, []);

  const filtered = complaints.filter(
    (c) =>
      c.rollNumber.toLowerCase().includes(search.toLowerCase()) &&
      (!category || c.category === category) &&
      (!status || c.status === status),
  );

  return (
    <div className="page-container">
      <h1>All Complaints</h1>

      <input
        placeholder="Search by Roll Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {[
          "Classroom",
          "Laboratory",
          "Library",
          "Washroom",
          "Electricity",
          "Internet",
          "Other",
        ].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Statuses</option>
        {["Pending", "In Progress", "Resolved"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>

      {filtered.length ? (
        <ComplaintList complaints={filtered} />
      ) : (
        <p>No complaints found.</p>
      )}
    </div>
  );
}

export default Complaints;
