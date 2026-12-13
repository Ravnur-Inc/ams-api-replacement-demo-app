export function ensureHeader(headers, name, value) {
  if (!headers.has(name)) headers.set(name, value);
}

export function buildHeaders(file) {
  const headers = new Headers();

  if (file && file.type && !headers.has("Content-Type")) {
    headers.set("Content-Type", file.type);
  }
  return headers;
}

export function log(msg) {
  const logEl = document.getElementById("log");
  const t = new Date().toLocaleTimeString();
  logEl.textContent += `[${t}] ${msg}\n`;
  logEl.scrollTop = logEl.scrollHeight;
}

export const clearLog = () => {
  const logEl = document.getElementById("log");
  logEl.textContent = "";
}