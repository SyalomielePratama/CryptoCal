import { useEffect, useState } from "react";
import axios from "axios";

export const useFetchSymbols = () => {
  const [symbols, setSymbols] = useState([]);

  useEffect(() => {
    axios.get("https://api.binance.com/api/v3/exchangeInfo")
      .then(res => {
        const pairs = res.data.symbols
          .filter(s => s.symbol.endsWith("USDT") && s.status === "TRADING")
          .map(s => s.symbol);
        setSymbols(pairs);
      }).catch(console.error);
  }, []);

  return symbols;
};
