import { useState } from "react";
import { registerUser } from "../services/authService";
import { pageStyle, inputStyle, buttonStyle, formContainer } 
  from "../styles/formStyles";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await registerUser(form);

    if (result._id) {
      alert("Account created successfully!");
      window.location.href = "/signin";
    } else {
      alert(result.error || "Registration failed");
    }
  };

  return (
    <div style={pageStyle}>
      <h1>Sign Up</h1>

      <form style={formContainer} onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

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
          Create Account
        </button>
      </form>
    </div>
  );
}
