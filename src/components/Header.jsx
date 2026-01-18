import { useState, useEffect } from "react";
import "./Header.css";

const Header = ({ title, userName, onDownload }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const avatarLetter = (userName || "A").charAt(0).toUpperCase();

  return (
    <div className="header">
      <div className="header-unified-card">

        {/* LEFT BRAND */}
        <div className="header-brand">
          <img src="/logo.png" alt="Logo" className="header-logo" />

          <div className="header-brand-text">
            <div className="header-title-text">{title}</div>
            <div className="header-date-text">{currentDate}</div>
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="header-actions">
          {/* Theme toggle */}
          <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Download */}
          <button className="icon-btn" onClick={onDownload} title="Download JSON">
            📥
          </button>

          {/* User */}
          <div className="header-user-pill">
            <div className="header-user-avatar">{avatarLetter}</div>
            <span>{userName || "Admin User"}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Header;
