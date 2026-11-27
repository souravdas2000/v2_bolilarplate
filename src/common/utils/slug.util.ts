/**
 * Generates a URL-safe slug from any string.
 * Example: "Hello World! 123" → "hello-world-123"
 */
export function generateSlug(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
