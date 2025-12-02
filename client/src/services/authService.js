const API_URL = "https://comp229-web-app-dev-assmt4.onrender.com/api/auth/";

// Attach JWT token to protected requests
export function getAuthHeader() {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

// Register user
export async function registerUser(userData) {
  const response = await fetch(API_URL + "register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  return response.json();
}

// Login user
export async function loginUser(userData) {
  const response = await fetch(API_URL + "login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  return response.json();
}
