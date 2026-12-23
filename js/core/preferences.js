const KEY = "multipurpose-site-preferences";
function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}
function write(value) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Storage may be unavailable; site remains usable. */
  }
}
export function getPreferences() {
  return read();
}
export function savePreference(name, value) {
  const prefs = read();
  prefs[name] = value;
  write(prefs);
}
export function applyPreferences(config) {
  const prefs = read();
  const theme = prefs.theme || config.initialTheme || "light";
  const palette = prefs.palette || config.palette || "ocean";
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.palette = palette;
  return { theme, palette, language: prefs.language || "en" };
}
