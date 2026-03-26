import { Link } from "react-router-dom";
export default function NavBar() {
  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/game" style={linkStyle}>Add Game</Link>
    </nav>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-around", // Changed to around for better spacing
  padding: "1rem",
  backgroundColor: "#282c34",
  color: "white",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};