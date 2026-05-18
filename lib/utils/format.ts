export function fmtMoney(n: number, opts: { unit?: string; decimals?: number } = {}) {
  const { unit = "$M", decimals = 1 } = opts;
  if (Number.isNaN(n) || n === undefined || n === null) return "—";
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const formatted = abs.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  if (unit === "$M") return `${sign}$${formatted}M`;
  if (unit === "$K") return `${sign}$${formatted}K`;
  return `${sign}${formatted}${unit ? " " + unit : ""}`;
}

export function fmtLeverage(n: number) {
  if (n === undefined || n === null || Number.isNaN(n)) return "—";
  return `${n.toFixed(1)}x`;
}

export function fmtMoic(n: number) {
  if (n === undefined || n === null || Number.isNaN(n)) return "—";
  return `${n.toFixed(1)}x`;
}

export function fmtPct(n: number, decimals = 1) {
  if (n === undefined || n === null || Number.isNaN(n)) return "—";
  return `${n.toFixed(decimals)}%`;
}

export function fmtNumber(n: number, decimals = 0) {
  if (n === undefined || n === null || Number.isNaN(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtValueAtStake(value: number, unit: string) {
  if (unit === "EBITDA $M") return fmtMoney(value, { unit: "$M" });
  if (unit === "Cash $M") return fmtMoney(value, { unit: "$M" });
  if (unit === "Leverage turns") return `${value.toFixed(1)} turns`;
  return `${value}`;
}

export function fmtMonths(n: number) {
  return `${n} mo`;
}
