import { getAuthHeader } from "./authService";

const API_URL = "http://localhost:5001/api/contacts";

// GET all contacts
export async function getContacts() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getAuthHeader(),
  });
  return response.json();
}

// CREATE contact
export async function createContact(contact) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(contact),
  });
  return response.json();
}

// UPDATE contact
export async function updateContact(id, updates) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(updates),
  });
  return response.json();
}

// DELETE contact
export async function deleteContact(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return response.json();
}
