// GitHub Pages build only. Cache Components rejects the "force-static" that output: export needs
// on metadata routes, so the CI removes app/robots.ts and app/sitemap.ts and ships a plain robots.txt.
import { rmSync, writeFileSync } from "node:fs";

rmSync("app/robots.ts", { force: true });
rmSync("app/sitemap.ts", { force: true });
writeFileSync("public/robots.txt", "User-Agent: *\nAllow: /\n");
