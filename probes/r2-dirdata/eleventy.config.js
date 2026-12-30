module.exports = function (c) {
  const s = require("./shared.js");
  c.on("eleventy.contentMap", () => { s.l.push("new"); });
  return { dir: { input: "src" } };
};
