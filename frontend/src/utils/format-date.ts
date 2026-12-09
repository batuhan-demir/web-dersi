export function apiToInputDate(date: string): string {
  const [day, month, year] = date.split("-");

  return `${year}-${month}-${day}`;
}

export function inputToApiDate(date: string): string {
  const [year, month, day] = date.split("-");

  return `${day}-${month}-${year}`;
}

export function formatDate(date: string): string {
  const parsed = new Date(`${apiToInputDate(date)}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
