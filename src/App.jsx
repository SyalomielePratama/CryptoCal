import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./assets/css/App.css";

import { TEXT } from "./constants/text";
import { useFetchSymbols } from "./hooks/useFetchSymbols";
import PairList from "./components/PairList";
import ChartSection from "./components/ChartSection";
import ReturnCalculator from "./components/ReturnCalculator";
import Header from "./components/Header";

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    return saved === "en" ? "en" : "id";
  });

  const [query, setQuery] = useState("");
  const symbols = useFetchSymbols();
  const [selected, setSelected] = useState(null);
  const [interval, setInterval] = useState("15m");
  const [ohlc, setOhlc] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  // Resize Listener
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Save dark mode state
  useEffect(() => {
    document.body.className = darkMode ? "bg-dark text-white" : "";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Save language preference
  useEffect(() => localStorage.setItem("lang", lang), [lang]);

  // Save watchlist
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleLang = () => setLang(prev => (prev === "id" ? "en" : "id"));
  const toggleWatchlist = (sym) => {
    setWatchlist(prev =>
      prev.includes(sym) ? prev.filter(s => s !== sym) : [...prev, sym]
    );
  };

  return (
    <div className={`d-flex vh-100 overflow-hidden ${darkMode ? "bg-dark text-white" : ""}`}>
      {/* Sidebar Pair List */}
      {!isMobile && (
        <div
          className={`p-3 border-end ${darkMode ? "bg-secondary text-white" : "bg-light"}`}
          style={{ width: 250 }}
        >
          <h5>{TEXT[lang].listPairs}</h5>
          <PairList
            symbols={symbols}
            query={query}
            watchlist={watchlist}
            darkMode={darkMode}
            lang={lang}
            TEXT={TEXT}
            toggleWatchlist={toggleWatchlist}
            setSelected={setSelected}
            showFavorites={showFavorites}
            setQuery={setQuery}
            setShowFavorites={setShowFavorites}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-grow-1 p-3 overflow-auto">
        {/* ✅ Header Modular */}
        <Header
          lang={lang}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          toggleLang={toggleLang}
        />

        {/* Mobile Pair List */}
        {isMobile && (
          <PairList
            symbols={symbols}
            query={query}
            watchlist={watchlist}
            darkMode={darkMode}
            lang={lang}
            TEXT={TEXT}
            toggleWatchlist={toggleWatchlist}
            setSelected={setSelected}
            showFavorites={showFavorites}
            setQuery={setQuery}
            setShowFavorites={setShowFavorites}
          />
        )}

        {/* Chart Section */}
        <ChartSection
          selected={selected}
          interval={interval}
          setInterval={setInterval}
          ohlc={ohlc}
          setOhlc={setOhlc}
          lang={lang}
          darkMode={darkMode}
        />

        {/* Calculator */}
        <ReturnCalculator
          darkMode={darkMode}
          lang={lang}
          TEXT={TEXT}
        />
      </div>
    </div>
  );
}

export default App;
