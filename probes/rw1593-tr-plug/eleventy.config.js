module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addPlugin(require("./plug.js"));
  return { dir: { input: "src" } };
};
