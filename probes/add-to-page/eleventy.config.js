export default function (eleventyConfig) {
  eleventyConfig.addBundle("sprites", { hoist: false, delayed: true });
  eleventyConfig.addBundle("early", { hoist: false });
  const add = (name, ...args) => eleventyConfig.getBundleManagers()[name].addToPage(...args);
  eleventyConfig.addShortcode("icon", function (id) {
    add("sprites", this.page.url, `  <symbol id="${id}"></symbol>  `);
    add("early", this.page.url, `<i>${id}</i>`);
    return `<use href="#${id}"></use>`;
  });
  eleventyConfig.addShortcode("many", function () {
    add("sprites", this.page.url, ["<a></a>", " <b></b> ", "", "<a></a>"]);
    add("sprites", this.page.url, "<c></c>", "x,y");
    add("sprites", this.page.url, "<d></d>", ["z"]);
    add("sprites", this.page.url, "");
    add("sprites", this.page.url);
    return "";
  });
  eleventyConfig.htmlTransformer.addPosthtmlPlugin("html", (context) => (tree) => {
    add("sprites", context.url, '<symbol id="posthtml"></symbol>');
    add("early", context.url, "<i>posthtml</i>");
    return tree;
  });
  eleventyConfig.addTransform("adds", function (content) {
    add("sprites", this.page.url, '<symbol id="transform"></symbol>');
    add("early", this.page.url, "<i>transform</i>");
    return content;
  });
}
