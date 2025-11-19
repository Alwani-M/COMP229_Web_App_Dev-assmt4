// client/src/services/userService.js
import { getAuthHeader } from "./authService";

const API_URL = "http://localhost:5001/api/users";

// GET all users
export async function getAllUsers() {
  const response = await fetch(API_URL, {
    headers: getAuthHeader(),
  });
  return response.json();
}

// DELETE a user
export async function deleteUser(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return response.json();
}
