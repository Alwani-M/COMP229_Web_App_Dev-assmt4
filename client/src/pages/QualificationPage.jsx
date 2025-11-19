import { useEffect, useState } from "react";
import {
  getQualifications,
  addQualification,
  updateQualification,
  deleteQualification
} from "../services/qualificationService";

import {
  pageStyle,
  inputStyle,
  buttonStyle,
  deleteButtonStyle,
  editButtonStyle,
  saveButtonStyle,
  cancelButtonStyle
} from "../styles/formStyles";

export default function QualificationPage() {
  const [qualifications, setQualifications] = useState([]);
  const [form, setForm] = useState({ title: "", year: "" });

  // For Editing
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", year: "" });

  useEffect(() => {
    async function load() {
      const data = await getQualifications();
      console.log("Fetched qualifications:", data);
      setQualifications(data);
    }
    load();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newQ = await addQualification(form);
    console.log("New qualification response:", newQ); // Debug line
    if (newQ && newQ._id) {
      setQualifications([...qualifications, newQ]);
    } else {
      alert("Add failed: " + (newQ.message || "Unknown error"));
    }
    setForm({ title: "", year: "" });
  };

  // Start Editing
  const startEdit = (q) => {
    setEditId(q._id);
    setEditForm({
      title: q.title,
      year: q.year,
    });
  };

  const handleEdit = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const saveEdit = async () => {
    const updated = await updateQualification(editId, editForm);
    console.log("Updated qualification response:", updated); // Debug line
    if (updated && updated._id) {
      setQualifications(
        qualifications.map((q) =>
          q._id === editId ? updated : q
        )
      );
    } else {
      alert("Edit failed: " + (updated.message || "Unknown error"));
    }
    setEditId(null);
  };

  const removeQualification = async (id) => {
    const delResp = await deleteQualification(id);
    console.log("Delete qualification response:", delResp); // Debug line
    setQualifications(qualifications.filter((q) => q._id !== id));
  };

  const validQualifications = qualifications.filter(
    (q) =>
      typeof q.title === "string" && q.title.trim() !== "" &&
      (
        (typeof q.year === "string" && q.year.trim() !== "") ||
        (typeof q.year === "number" && !isNaN(q.year))
      )
  );

  return (
    <div style={pageStyle}>
      <h1>Qualifications</h1>

      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="title"
          placeholder="Qualification Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          style={inputStyle}
          type="number"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />

        <button style={buttonStyle} type="submit">
          Add Qualification
        </button>
      </form>

      <h2>All Qualifications</h2>

      <ul>
        {validQualifications.map((q) => (
          <li key={q._id} style={{ marginBottom: "10px" }}>
            {editId === q._id ? (
              <>
                <input
                  style={inputStyle}
                  name="title"
                  value={editForm.title}
                  onChange={handleEdit}
                />

                <input
                  style={inputStyle}
                  name="year"
                  value={editForm.year}
                  onChange={handleEdit}
                />

                <button style={saveButtonStyle} onClick={saveEdit}>
                  Save
                </button>

                <button
                  style={cancelButtonStyle}
                  onClick={() => setEditId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <strong>{q.title}</strong> — {q.year}

                <button
                  style={editButtonStyle}
                  onClick={() => startEdit(q)}
                >
                  Edit
                </button>

                <button
                  style={deleteButtonStyle}
                  onClick={() => removeQualification(q._id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
