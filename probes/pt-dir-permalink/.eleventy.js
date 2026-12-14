module.exports = function (c) {
  c.addPassthroughCopy("src/games");
  return { dir: { input: "src", output: "_site" } };
};
