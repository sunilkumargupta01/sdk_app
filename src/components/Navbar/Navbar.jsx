import React, { useState } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dashboard">
      {/* Hamburger Button (mobile only) */}
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div>
          <h3>SDK Showcase</h3>
          <p className="p">Base44 Platform Demo</p>
        </div>
        <hr />

        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="manager"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              Entity Manager
            </NavLink>
          </li>

          <li>
            <NavLink
              to="ai-play"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              AI Playground
            </NavLink>
          </li>

          <li>
            <NavLink
              to="file-operation"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              File Operations
            </NavLink>
          </li>

          <li>
            <NavLink
              to="profile"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              Profile
            </NavLink>
          </li>
        </ul>

        <div className="bottom-section">
          <div className="bottom-name">
            <p className="botom-p">S</p>
            <h4>Sunil Kumar Gupta</h4>
          </div>
          <p>sunilkumar302628@gmail.c...</p>
          <button>Logout</button>
        </div>
      </aside>
    </div>
  );
};

export default Navbar;
