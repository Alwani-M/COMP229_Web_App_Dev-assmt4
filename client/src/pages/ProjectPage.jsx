import { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

import {
  pageStyle,
  formContainer,
  inputStyle,
  buttonStyle,
  listItem,
  deleteButtonStyle,
  editButtonStyle,
  saveButtonStyle,
  cancelButtonStyle
} from "../styles/formStyles";

export default function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    link: "",
  });

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    link: "",
  });

  // LOAD PROJECTS
  useEffect(() => {
    async function loadData() {
      const data = await getProjects();
      setProjects(data);
    }
    loadData();
  }, []);

  // CREATE NEW PROJECT
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProject = await createProject(form);
    setProjects([...projects, newProject]);

    setForm({ title: "", description: "", link: "" });
  };

  // EDIT PROJECT
  const startEdit = (project) => {
    setEditId(project._id);
    setEditForm({
      title: project.title,
      description: project.description,
      link: project.link,
    });
  };

  const handleEdit = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const saveEdit = async () => {
    const updated = await updateProject(editId, editForm);
    setProjects(projects.map((p) => (p._id === editId ? updated : p)));
    setEditId(null);
  };

  // DELETE PROJECT
  const removeProject = async (id) => {
    await deleteProject(id);
    setProjects(projects.filter((p) => p._id !== id));
  };

  return (
    <div style={pageStyle}>
      <h1>Projects</h1>

      {/* CREATE FORM */}
      <form style={formContainer} onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          name="title"
          placeholder="Project Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          style={inputStyle}
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          style={inputStyle}
          name="link"
          placeholder="Project Link (optional)"
          value={form.link}
          onChange={handleChange}
        />

        <button style={buttonStyle} type="submit">
          Add Project
        </button>
      </form>

      <h2>All Projects</h2>

      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ul>
          {projects.map((p) => (
            <li key={p._id} style={listItem}>
              {editId === p._id ? (
                <>
                  <input
                    style={inputStyle}
                    name="title"
                    value={editForm.title}
                    onChange={handleEdit}
                  />

                  <input
                    style={inputStyle}
                    name="description"
                    value={editForm.description}
                    onChange={handleEdit}
                  />

                  <input
                    style={inputStyle}
                    name="link"
                    value={editForm.link}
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
                  <strong>{p.title}</strong> — {p.description}
                  {p.link && (
                    <>
                      {" "}
                      <a href={p.link} target="_blank" rel="noreferrer">
                        (View)
                      </a>
                    </>
                  )}

                  <button
                    style={editButtonStyle}
                    onClick={() => startEdit(p)}
                  >
                    Edit
                  </button>

                  <button
                    style={deleteButtonStyle}
                    onClick={() => removeProject(p._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
