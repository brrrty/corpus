module.exports = (c) => {
  c.addPlugin(c.resolvePlugin("@11ty/eleventy/html-base-plugin"));
  c.addTransform("t", function (content) { return `[${typeof content} ${content}]`; });
  return { dir: { input: "src" } };
};
