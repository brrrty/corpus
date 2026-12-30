module.exports = (c) => {
  class K { #n = 0; get n() { return this.#n; } up() { this.#n++; return this; } }
  const k = new K();
  c.addGlobalData("eleventyComputed.a", () => (data) => data.collections.all.length ? k.up() : k);
  c.addFilter("n", (x) => x.n);
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
