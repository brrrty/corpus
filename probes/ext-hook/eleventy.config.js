import fs from "node:fs";
import path from "node:path";
export default function (eleventyConfig) {
  eleventyConfig.on("eleventy.after", ({ results, dir }) => {
    for (const r of results) {
      try {
        const d = path.join(dir.output, r.url);
        fs.mkdirSync(d, { recursive: true });
        fs.writeFileSync(path.join(d, "index.md"), "src");
      } catch (e) {
        fs.appendFileSync("hook-errors.log", String(e.message) + "\n");
      }
    }
  });
  return { dir: { input: "src", output: "_site" } };
}
