import React from "react";
import { getIconUrl } from "../utils/icons";
import { formatSymbol } from "../utils/format";

const PairList = ({ symbols, query, watchlist, darkMode, lang, TEXT, toggleWatchlist, setSelected, showFavorites, setQuery, setShowFavorites }) => {
  const filtered = (showFavorites ? symbols.filter(s => watchlist.includes(s)) : symbols)
    .filter(sym => sym.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 50);

  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <input
          type="text"
          className={`form-control me-2 ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
          placeholder={TEXT[lang].searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className={`btn btn-sm btn-outline-${darkMode ? "light" : "dark"}`}
          onClick={() => setShowFavorites(!showFavorites)}
        >
          {showFavorites ? TEXT[lang].favorites : TEXT[lang].allPairs}
          <i className={`ms-1 bi ${showFavorites ? "bi-star-fill" : "bi-star"}`}></i>
        </button>
      </div>
      <ul className="list-group overflow-auto" style={{ maxHeight: "200px" }}>
        {filtered.length > 0 ? filtered.map(sym => {
          const isFav = watchlist.includes(sym);
          return (
            <li
              key={sym}
              className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
              onClick={() => setSelected(sym)}
              style={{ cursor: "pointer" }}
            >
              <div className="d-flex align-items-center gap-2">
                <img
                  src={getIconUrl(sym)}
                  alt={sym}
                  onError={(e) => (e.target.style.display = "none")}
                  style={{ width: 20, height: 20 }}
                />
                <span>{formatSymbol(sym)}</span>
              </div>
              <button
                className={`btn btn-sm btn-link p-0 ${darkMode ? "text-warning" : "text-secondary"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWatchlist(sym);
                }}
              >
                <i className={`bi ${isFav ? "bi-star-fill" : "bi-star"}`}></i>
              </button>
            </li>
          );
        }) : (
          <li className="list-group-item text-muted">{TEXT[lang].noResult}</li>
        )}
      </ul>
    </div>
  );
};

export default PairList;
