module.exports = function (c) {
  c.addPassthroughCopy("robots.txt");
  return { dir: { input: "src", output: "_site" } };
};
