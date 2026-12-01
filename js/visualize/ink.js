/**
 * Colours for text and lines drawn on the canvases, read from the
 * christophermpalmer.com theme (linked in index.html), so the panels match
 * the page around them and follow theme updates. The fallbacks are the
 * theme's current values, used if the stylesheet hasn't loaded.
 *
 * The cell colours and highlight rings are this app's own visualization
 * palette and stay in the view files.
 *
 * The site has a light and a dark mode. The theme switches its colours by
 * itself; canvases have to be redrawn, so the app calls onThemeChange().
 */

/** @type {Record<string, string>} */
const cache = {};

/**
 * @param {string} name CSS custom property
 * @param {string} fallback
 */
const token = (name, fallback) => {
  if (!(name in cache)) {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    cache[name] = value || fallback;
  }
  return cache[name];
};

/**
 * Calls back after the page switches between light and dark: the visitor's
 * device setting changed, or they used the site header's toggle (which sets
 * data-theme on <html>). Cached colours are re-read first.
 * @param {() => void} callback
 */
export function onThemeChange(callback) {
  const changed = () => {
    for (const name of Object.keys(cache)) delete cache[name];
    callback();
  };
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", changed);
  new MutationObserver(changed).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}

export const ink = {
  /** Panel titles and row labels ("Merge runs", "Left", "Sorted"). */
  get label() {
    return token("--color-label", "#475569");
  },
  /** Hints and small annotations ("Start sort to see runs", "≤ pivot"). */
  get hint() {
    return token("--color-text-secondary", "#64748b");
  },
  /** Heap tree edges. */
  get line() {
    return token("--color-border", "#cbd5e1");
  },
  /** Quick sort's active-range bracket. */
  get bracket() {
    return token("--color-text-muted", "#94a3b8");
  },
};
