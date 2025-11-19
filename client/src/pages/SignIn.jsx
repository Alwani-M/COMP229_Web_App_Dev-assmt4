import { useState } from "react";
import { loginUser } from "../services/authService";
import { pageStyle, inputStyle, buttonStyle, formContainer } 
  from "../styles/formStyles";

export default function SignIn() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await loginUser(form);

    if (result.token) {
      localStorage.setItem("token", result.token);
      window.location.href = "/dashboard";
    } else {
      alert(result.error || "Login failed");
    }
  };

  return (
    <div style={pageStyle}>
      <h1>Sign In</h1>

      <form style={formContainer} onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          style={inputStyle}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button style={buttonStyle} type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
