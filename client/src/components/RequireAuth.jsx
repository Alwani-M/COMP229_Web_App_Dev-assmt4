import { Navigate } from "react-router-dom";

export default function RequireAuth({ children }) {
  const token = localStorage.getItem("token");

  // No token → always redirect to login
  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}
