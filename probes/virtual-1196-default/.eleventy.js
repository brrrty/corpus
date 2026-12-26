module.exports = function (c) {
  c.addTemplate("u.txt", "txt", {});
  c.addTemplate("w.html", "w", {});
  return { dir: { input: "src" } };
};
