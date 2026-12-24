export default function (eleventyConfig) {
  eleventyConfig.addTransform("n", function stamp(content) { stamp.seen = stamp.seen || []; stamp.seen.push(1); return content + stamp.seen.length; });
  return { dir: { input: "src" } };
}
