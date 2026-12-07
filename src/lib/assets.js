// Base path for the GitHub Pages site (https://<user>.github.io/portfolio/).
// Kept in sync with `basePath` in next.config.js, which injects it as an
// inlined build-time value.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (path) => `${BASE}${path}`;
