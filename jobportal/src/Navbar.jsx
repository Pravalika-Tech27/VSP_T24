 // src/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ setSearchQuery }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    setSearchQuery(input);
    navigate("/"); // Redirect to Home to show results
  };

  return (
    <header className="menu_bar">
      <div className="logo">
        <Link to="/" style={{ textDecoration: "none", color: "#ae09e5" }}>
          Stream<span>Sphere</span>
        </Link>
      </div>

      <nav className="nav-links">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/tvshows">TV Shows</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;