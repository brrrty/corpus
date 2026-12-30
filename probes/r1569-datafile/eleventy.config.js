module.exports = function (c) {
  let map;
  const kept = require("./kept.js");
  c.on("eleventy.contentMap", (m) => { kept.list.push(...Object.keys(m.urlToInputPath)); });
  return { dir: { input: "src" } };
};
