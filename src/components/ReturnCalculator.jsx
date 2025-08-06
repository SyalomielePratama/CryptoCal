import React, { useState } from "react";

const ReturnCalculator = ({ darkMode, lang, TEXT }) => {
  const [modal, setModal] = useState("");
  const [currency, setCurrency] = useState("IDR");
  const [entry, setEntry] = useState("");
  const [exit, setExit] = useState("");

  const modalNum = parseFloat(modal);
  const entryNum = parseFloat(entry);
  const exitNum = parseFloat(exit);

  const unit = modalNum && entryNum ? modalNum / entryNum : 0;
  const nilaiJual = unit * (exitNum || 0);
  const fee = nilaiJual * 0.006;
  const total = nilaiJual - fee;
  const profit = total - (modalNum || 0);

  const formatCurrency = (val) => {
    return (currency === "IDR" ? "Rp " : "$ ") + val.toLocaleString(lang === "id" ? "id-ID" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <div className="calculator mt-4">
      <h2>{TEXT[lang].calculatorTitle}</h2>
      <div className="row g-3 mb-3">
        <div className="col-sm-3">
          <label className="form-label">{TEXT[lang].modalLabel} ({currency})</label>
          <input
            type="number"
            className={`form-control ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
            value={modal}
            onChange={e => setModal(e.target.value)}
            min="0"
          />
        </div>
        <div className="col-sm-3">
          <label className="form-label">{TEXT[lang].modalCurrency}</label>
          <select
            className={`form-select ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
            value={currency}
            onChange={e => setCurrency(e.target.value)}
          >
            <option value="IDR">{TEXT[lang].currencyIDR}</option>
            <option value="USD">{TEXT[lang].currencyUSD}</option>
          </select>
        </div>
        <div className="col-sm-3">
          <label className="form-label">{TEXT[lang].entryLabel} ({currency})</label>
          <input
            type="number"
            className={`form-control ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
            value={entry}
            onChange={e => setEntry(e.target.value)}
            min="0"
          />
        </div>
        <div className="col-sm-3">
          <label className="form-label">{TEXT[lang].exitLabel} ({currency})</label>
          <input
            type="number"
            className={`form-control ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
            value={exit}
            onChange={e => setExit(e.target.value)}
            min="0"
          />
        </div>
      </div>

      <table className={`table table-bordered ${darkMode ? "table-dark" : ""}`}>
        <tbody>
          <tr>
            <td>{TEXT[lang].unit}</td>
            <td>{unit.toFixed(6)}</td>
          </tr>
          <tr>
            <td>{TEXT[lang].nilaiJual}</td>
            <td>{formatCurrency(nilaiJual)}</td>
          </tr>
          <tr>
            <td>{TEXT[lang].fee}</td>
            <td>{formatCurrency(fee)}</td>
          </tr>
          <tr>
            <td>{TEXT[lang].total}</td>
            <td>{formatCurrency(total)}</td>
          </tr>
          <tr>
            <td>{TEXT[lang].profit}</td>
            <td>{formatCurrency(profit)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ReturnCalculator;
