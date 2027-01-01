module.exports = (c) => {
  c.addBundle("css");
  c.addShortcode("viajs", function () { return c.javascriptFunctions ? "" : ""; });
  c.addTransform("0", (h) => h + "|" + h.replace(/\//g, "\\"));
};
