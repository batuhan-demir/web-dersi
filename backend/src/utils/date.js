const DATE_PATTERN = /^(\d{2})-(\d{2})-(\d{4})$/;

export function parseDate(value) {
  if (typeof value !== "string") {
    return value;
  }

  const match = DATE_PATTERN.exec(value);

  if (!match) {
    return new Date(NaN);
  }

  const [, day, month, year] = match.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (date.getUTCDate() !== day || date.getUTCMonth() !== month - 1) {
    return new Date(NaN);
  }

  return date;
}

export function formatDate(date) {
  if (!(date instanceof Date)) {
    return date;
  }

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");

  return `${day}-${month}-${date.getUTCFullYear()}`;
}

export function todayStart() {
  const now = new Date();

  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}
