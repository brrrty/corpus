module.exports = function (c) {
  c.addShortcode("w", function () { this.ctx.environments.extra = "E"; return "w"; });
  c.addShortcode("v", function () { this.ctx.push({ sc: 1 }); return "v"; });
  return { dir: { input: "src", output: "_site" } };
};
