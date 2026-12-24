module.exports = function (c) {
  c.addFilter("keepLang", function (list, lang) {
    return list.filter((e) => e.lang === (lang || this.page.lang));
  });
  c.addFilter("seeThis", function () {
    return `page=${typeof this.page} eleventy=${typeof this.eleventy} ctx=${typeof this.ctx} sibling=${typeof this.keepLang}`;
  });
  c.addShortcode("greet", (n) => `hi ${n}`);
  c.addPairedShortcode("wrap", (body, t) => `<${t}>${body}</${t}>`);
  c.addNunjucksFilter("njkOnly", (v) => v);
  c.addLiquidFilter("liquidOnly", (v) => v);
  c.addAsyncFilter("later", async (v) => v);
  c.addGlobalData("rows", [{ n: "a", lang: "en" }, { n: "b", lang: "fr" }, { n: "c", lang: "en" }]);
  return { dir: { input: "src" } };
};
