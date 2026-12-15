module.exports = function (c) {
  c.addFilter("fm", function (coll) {
    return coll.map((p) => {
      try {
        const f = p.template.frontMatter;
        return p.inputPath + " data=" + JSON.stringify(f && f.data) + " content=" + JSON.stringify(f && f.content);
      } catch (e) {
        return p.inputPath + " threw=" + e.message;
      }
    }).join("\n");
  });
  c.addCollection("pages", (api) => api.getFilteredByGlob("src/pages/*"));
  return { dir: { input: "src", output: "_site" } };
};
