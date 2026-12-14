module.exports = function (c) {
  c.addPassthroughCopy("src/admin");
  return { dir: { input: "src", output: "_site" } };
};
