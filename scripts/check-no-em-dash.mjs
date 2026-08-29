import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const ignored = new Set([".git", ".next", ".open-next", ".wrangler", "dist", "node_modules", "playwright-report", "test-results", "coverage"]);
const textExtensions = new Set(["", ".css", ".html", ".js", ".jsx", ".json", ".md", ".mjs", ".svg", ".ts", ".tsx", ".txt", ".webmanifest", ".xml", ".yaml", ".yml"]);
const hits = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) await walk(fullPath);
    else if (textExtensions.has(extname(entry.name))) {
      const content = await readFile(fullPath, "utf8").catch(() => "");
      if (content.includes("\u2014")) hits.push(fullPath);
    }
  }
}

await walk(process.cwd());
if (hits.length) {
  console.error(`Em dash found in:\n${hits.join("\n")}`);
  process.exit(1);
}
console.log("No em dash characters found.");
