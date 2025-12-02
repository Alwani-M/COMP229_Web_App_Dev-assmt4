import { getAuthHeader } from "./authService";

const API_URL = "https://comp229-web-app-dev-assmt4.onrender.com/api/auth/";

// GET all projects
export async function getProjects() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: getAuthHeader(),
  });
  return response.json();
}

// CREATE project
export async function createProject(project) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(project),
  });
  return response.json();
}

// UPDATE project
export async function updateProject(id, updates) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(updates),
  });
  return response.json();
}

// DELETE project
export async function deleteProject(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return response.json();
}
