import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="page-container">
      <h1>Campus Complaint Dashboard</h1>

      <div className="dashboard-cards">
        <div>Total Complaints: {stats.total}</div>
        <div>Pending: {stats.pending}</div>
        <div>In Progress: {stats.inProgress}</div>
        <div>Resolved: {stats.resolved}</div>
      </div>
    </div>
  );
}

export default Dashboard;
