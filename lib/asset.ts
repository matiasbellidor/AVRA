// Public files live at the site root. When the site is served from a sub-path
// (GitHub Pages: /AVRA) set NEXT_PUBLIC_BASE_PATH so plain <img> and <source> URLs follow.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;
