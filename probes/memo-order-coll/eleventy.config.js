import fs from "node:fs";
const cache = new Map();
const calls = [];
export default function (eleventyConfig) {
  eleventyConfig.addFilter("memoTags", function (tags = []) {
    const key = [...tags].sort().join("|");
    const hit = cache.has(key);
    const page = this && this.page ? this.page.inputPath : "?";
    calls.push(`${page} tags=${tags.join(",")} hit=${hit}`);
    if (hit) return cache.get(key);
    const out = tags.filter((t) => t !== "x");
    cache.set(key, out);
    return out;
  });
  eleventyConfig.on("eleventy.after", () => {
    fs.writeFileSync("calls.log", calls.join("\n") + "\n");
  });
  return { dir: { input: "src", output: "_site" } };
}
