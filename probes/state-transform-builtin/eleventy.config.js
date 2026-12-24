export default function (eleventyConfig) {
  eleventyConfig.addTransform("n", (content) => { const m = Math; m.n = (m.n || 0) + 1; return content + m.n; });
  return { dir: { input: "src" } };
}
