import { useEffect, useState } from "react";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from "../services/contactService";

import {
  pageStyle,
  formContainer,
  inputStyle,
  textAreaStyle,
  buttonStyle,
  listItem,
  editButtonStyle,
  saveButtonStyle,
  cancelButtonStyle,
  deleteButtonStyle,
} from "../styles/formStyles";

export default function ContactPage() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    async function loadData() {
      const data = await getContacts();
      setContacts(data);
    }
    loadData();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newC = await createContact(form);
    setContacts([...contacts, newC]);

    setForm({ name: "", email: "", message: "" });
  };

  const startEdit = (c) => {
    setEditId(c._id);
    setEditForm({
      name: c.name,
      email: c.email,
      message: c.message,
    });
  };

  const handleEdit = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const saveEdit = async () => {
    const updated = await updateContact(editId, editForm);

    setContacts(contacts.map((c) => (c._id === editId ? updated : c)));

    setEditId(null);
  };

  const removeContact = async (id) => {
    await deleteContact(id);
    setContacts(contacts.filter((c) => c._id !== id));
  };

  return (
    <div style={pageStyle}>
      <h1>Contact Messages</h1>

      <form style={formContainer} onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          style={inputStyle}
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          style={textAreaStyle}
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button style={buttonStyle} type="submit">
          Add Contact
        </button>
      </form>

      <h2>All Messages</h2>

      {contacts.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        <ul>
          {contacts.map((c) => (
            <li key={c._id} style={listItem}>
              {editId === c._id ? (
                <>
                  <input
                    style={inputStyle}
                    name="name"
                    value={editForm.name}
                    onChange={handleEdit}
                  />
                  <input
                    style={inputStyle}
                    name="email"
                    value={editForm.email}
                    onChange={handleEdit}
                  />
                  <textarea
                    style={textAreaStyle}
                    name="message"
                    value={editForm.message}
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
                  <strong>{c.name}</strong> — {c.email}
                  <br />
                  <span>{c.message}</span>

                  <button style={editButtonStyle} onClick={() => startEdit(c)}>
                    Edit
                  </button>

                  <button
                    style={deleteButtonStyle}
                    onClick={() => removeContact(c._id)}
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
