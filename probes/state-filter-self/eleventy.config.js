export default function (eleventyConfig) {
  eleventyConfig.addFilter("n", function count(v) { count.n = (count.n || 0) + 1; return v + count.n; });
  return { dir: { input: "src" } };
}
