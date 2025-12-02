// client/src/services/qualificationService.js
import { getAuthHeader } from "./authService";

const API_URL = "https://comp229-web-app-dev-assmt4.onrender.com/api/auth/";

// GET all qualifications
export async function getQualifications() {
  const res = await fetch(API_URL, {
    headers: getAuthHeader(),
  });
  return res.json();
}

// POST create qualification
export async function addQualification(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

// PUT update qualification
export async function updateQualification(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

// DELETE qualification
export async function deleteQualification(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return res.json();
}
