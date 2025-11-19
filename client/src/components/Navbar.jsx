import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ background: "black", padding: "10px", color: "white" }}>
      <span style={{ fontSize: "22px", fontWeight: "bold", marginRight: "20px" }}>
        PortfolioApp
      </span>

      <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
        Dashboard
      </Link>

      <Link to="/qualifications" style={{ color: "white", marginRight: "20px" }}>
        Qualifications
      </Link>

      <Link to="/projects" style={{ color: "white", marginRight: "20px" }}>
        Projects
      </Link>

      <Link to="/contact" style={{ color: "white", marginRight: "20px" }}>
        Contact
      </Link>

      <button
        onClick={logout}
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </nav>
  );
}
