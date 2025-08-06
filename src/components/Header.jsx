import React from "react";
import { TEXT } from "../constants/text";

const Header = ({ lang, darkMode, toggleDarkMode, toggleLang }) => {
  return (
    <div className="mb-3 d-flex justify-content-between align-items-center flex-wrap">
      <h1 className="h4 mb-0">📊 Crypto Chart & Kalkulator Return</h1>
      <div className="d-flex gap-2">
        <button
          className={`btn btn-outline-${darkMode ? "light" : "dark"}`}
          onClick={toggleDarkMode}
          title={TEXT[lang].darkModeToggle}
        >
          {darkMode ? <i className="bi bi-sun-fill"></i> : <i className="bi bi-moon-fill"></i>}
        </button>
        <button
          className={`btn btn-outline-${darkMode ? "light" : "dark"}`}
          onClick={toggleLang}
          title={TEXT[lang].languageToggle}
        >
          {lang === "id" ? "EN" : "ID"}
        </button>
      </div>
    </div>
  );
};

export default Header;
