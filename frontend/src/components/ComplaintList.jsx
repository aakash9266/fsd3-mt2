import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintList({ complaints }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Roll Number</th>
          <th>Category</th>
          <th>Location</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {complaints.map((c) => (
          <tr key={c._id}>
            <td>{c.studentName}</td>
            <td>{c.rollNumber}</td>
            <td>{c.category}</td>
            <td>{c.location}</td>
            <td>
              <StatusBadge status={c.status} />
            </td>
            <td>
              <Link to={`/complaints/${c._id}`}>View</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ComplaintList;
