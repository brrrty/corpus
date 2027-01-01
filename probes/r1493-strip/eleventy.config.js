module.exports = (c) => {
  c.addTransform("strip", (h) => h.replace(/\/\*[^]*?\*\//g, ""));
  c.addBundle("css", { delayed: true });
};
