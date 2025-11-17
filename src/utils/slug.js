export function toSlug(str = "") {
  return str
    .toString()
    .trim()
    .toLowerCase()
    .replace(/dr\.?\s+/g, "dr-")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}