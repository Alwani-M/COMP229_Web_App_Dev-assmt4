import { useEffect, useState } from "react";
import { getQualifications } from "../services/qualificationService";
import { getProjects } from "../services/projectService";
import { getContacts } from "../services/contactService";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    qualifications: 0,
    projects: 0,
    contacts: 0,
  });

  useEffect(() => {
    async function loadData() {
      try {
        const q = await getQualifications();
        const p = await getProjects();
        const c = await getContacts();

        setCounts({
          qualifications: q.length,
          projects: p.length,
          contacts: c.length,
        });
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    }

    loadData();
  }, []);

  const boxStyle = {
    background: "#f7f7f7",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    fontSize: "18px",
    border: "1px solid #ddd",
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      <p>Welcome to your Portfolio Admin Panel.</p>

      <div style={boxStyle}>
        <strong>Total Qualifications:</strong> {counts.qualifications}
      </div>

      <div style={boxStyle}>
        <strong>Total Projects:</strong> {counts.projects}
      </div>

      <div style={boxStyle}>
        <strong>Total Contact Messages:</strong> {counts.contacts}
      </div>
    </div>
  );
}
