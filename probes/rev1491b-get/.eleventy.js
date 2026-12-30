module.exports = (c) => {
 c.addShortcode("s", () => "early"); c.addJavaScriptFunction("j", () => "early");
 c.addFilter("all", () => [c.getShortcodes().s(), c.getShortcodes().n?.(), c.getPairedShortcodes().p?.(), c.getFilter("j")(), c.getFilter("slugify")("A b"), Object.hasOwn(c.getFilters(), "nf"), "nj" in c.getFilters()].join("|"));
 c.on("eleventy.config", () => { c.addShortcode("s", () => "late"); c.addShortcode("n", () => "newlate"); c.addPairedShortcode("p", () => "plate"); c.addJavaScriptFunction("j", () => "late"); c.addFilter("slugify", () => "lateslug"); c.addFilter("nf", () => 1); c.addNunjucksFilter("nj", () => 1); });
};
