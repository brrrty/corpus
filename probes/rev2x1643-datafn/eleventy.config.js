module.exports = (c) => {
  const list = [];
  const kept = require("./list.js");c.addGlobalData("eleventyComputed.a", () => (data) => { kept.push(data.page.fileSlug); return kept; });
  
  return { dir: { input: "src" } };
};
