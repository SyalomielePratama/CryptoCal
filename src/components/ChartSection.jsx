import React, { useEffect, useState } from "react";
import axios from "axios";
import Chart from "react-apexcharts";
import { INTERVAL_OPTIONS, TEXT } from "../constants/text";
import { formatDateJakarta, formatSymbol } from "../utils/format";

const ChartSection = ({ selected, interval, setInterval, ohlc, setOhlc, lang, darkMode }) => {
  useEffect(() => {
    if (!selected) return;

    axios.get("https://api.binance.com/api/v3/klines", {
      params: { symbol: selected, interval, limit: 100 }
    }).then(res => {
      const formatted = res.data.map(d => ({
        x: new Date(d[0]),
        y: [
          parseFloat(d[1]),
          parseFloat(d[2]),
          parseFloat(d[3]),
          parseFloat(d[4])
        ]
      }));
      setOhlc(formatted);
    }).catch(console.error);
  }, [selected, interval, setOhlc]);

  return selected ? (
    <>
      <div className="mb-3 d-flex align-items-center gap-3 flex-wrap">
        <h2 className="mb-0">{formatSymbol(selected)}</h2>
        <select
          className={`form-select w-auto ${darkMode ? "bg-dark text-white border-secondary" : ""}`}
          value={interval}
          onChange={e => setInterval(e.target.value)}
        >
          {INTERVAL_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>
              {lang === "id" ? opt.label.id : opt.label.en}
            </option>
          ))}
        </select>
      </div>

      {ohlc.length > 0 && (
        <Chart
          options={{
            chart: {
              type: "candlestick",
              background: darkMode ? "#343a40" : "#fff"
            },
            title: {
              text: TEXT[lang].chartTitle(interval),
              align: "left",
              style: { color: darkMode ? "#fff" : "#000" }
            },
            xaxis: {
              type: "datetime",
              labels: { style: { colors: darkMode ? "#fff" : "#000" } }
            },
            yaxis: {
              labels: {
                formatter: (val) => val.toFixed(2),
                style: { colors: darkMode ? "#fff" : "#000" }
              }
            },
            tooltip: {
              enabled: true,
              x: {
                formatter: (val) => {
                  const d = new Date(val);
                  return formatDateJakarta(d);
                }
              }
            }
          }}
          series={[{ data: ohlc }]}
          type="candlestick"
          height={350}
        />
      )}
    </>
  ) : (
    <p>{TEXT[lang].selectPair}</p>
  );
};

export default ChartSection;
