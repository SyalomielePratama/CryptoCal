export const getIconUrl = (symbol) => {
  const coin = symbol.replace("USDT", "").toLowerCase();
  return `https://cryptoicon-api.pages.dev/api/icon/${coin}`;
};
