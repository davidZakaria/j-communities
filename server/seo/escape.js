/** Escape text for HTML attribute values. */
export function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Serialize JSON-LD safely (prevents </script> breakout). */
export function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}