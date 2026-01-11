const formatActivityDate = (date: string) => {
  if (!date) return "";

  const d = new Date(date);

  return d.toLocaleDateString("en-US", {
    month: "short", // "Nov"
    day: "2-digit",
    year: "numeric",
  });
};
export default formatActivityDate;

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export const formatCurrency = (value: number) =>
  `₦${new Intl.NumberFormat("en-US").format(value)}`;


export const truncated = (text: string, maxLength = 13) => {
  if (!text) return "No address";
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


export function formatDate(
  dateString?: string,
  style: "slash" | "long" = "slash"
) {
  if (!dateString) return "—";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "—";

  if (style === "slash") {
    // → "12/03/2023"
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  }

  // → "Dec 03, 2025"
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}
