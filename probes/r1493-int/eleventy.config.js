module.exports = (c) => {
  c.addBundle("css");
  c.addTransform("0", (h) => h.replace("x", "y") + "|" + h.length + "|" + h.replace(/</g, "&lt;"));
};
