const fs = require("fs");
module.exports = function (c) {
  c.on("eleventy.before", () => { fs.writeFileSync("src/zmade.md", "---\ntags: post\n---\nmade\n"); });
  c.addTemplate("m.md", "m", { tags: ["post"] });
  c.addTemplate("b.md", "b", { tags: ["post"] });
  c.addCollection("post2", (api) => api.getFilteredByTag("post"));
  return { dir: { input: "src" } };
};
