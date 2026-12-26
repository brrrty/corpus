module.exports = function (c) {
  c.addShortcode("ks", function () { return Object.keys(this).sort().join(); });
  return { dir: { input: "src", output: "_site" } };
};
