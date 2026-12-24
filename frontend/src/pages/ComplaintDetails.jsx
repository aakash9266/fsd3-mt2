import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from "../services/complaint.service";

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    getComplaintById(id)
      .then((res) => setComplaint(res.data))
      .catch(console.error);
  }, [id]);

  const changeStatus = async (status) => {
    const res = await updateComplaint(id, { status });
    setComplaint(res.data);
  };

  const removeComplaint = async () => {
    if (window.confirm("Delete this complaint?")) {
      await deleteComplaint(id);
      navigate("/complaints");
    }
  };

  if (!complaint) return <p>Loading...</p>;

  return (
    <div className="page-container">
      <h1>Complaint Details</h1>

      <p>Name: {complaint.studentName}</p>
      <p>Roll Number: {complaint.rollNumber}</p>
      <p>Email: {complaint.email}</p>
      <p>Category: {complaint.category}</p>
      <p>Location: {complaint.location}</p>
      <p>Description: {complaint.description}</p>
      <p>Status: {complaint.status}</p>

      <button onClick={() => changeStatus("In Progress")}>
        Mark In Progress
      </button>

      <button onClick={() => changeStatus("Resolved")}>Mark Resolved</button>

      <button onClick={removeComplaint}>Delete Complaint</button>
    </div>
  );
}

export default ComplaintDetails;
