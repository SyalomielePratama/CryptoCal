export const formatDateJakarta = (date) => {
  return date.toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export const formatSymbol = (sym) => {
  if (!sym) return "";
  return sym.endsWith("USDT") ? sym.slice(0, -4) + "/USDT" : sym;
};
