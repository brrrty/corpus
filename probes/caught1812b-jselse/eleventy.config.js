module.exports = function (c) {
  c.addFilter("safeContent", function (item) {
    try { return item.templateContent || null; } catch (e) { return null; }
  });
  c.addFilter("metaContent", function (item) {
    const html = item.templateContent;
    let meta = {};
    try { meta = JSON.parse(item.data.meta); } catch (e) { meta = { none: true }; }
    return html + JSON.stringify(meta);
  });
  c.addFilter("commentContent", function (item) {
    // nothing to catch here
    return item.templateContent;
  });
  c.addAsyncFilter("asyncContent", async function (item) {
    try { return item.templateContent || null; } catch (e) { return null; }
  });
  c.addShortcode("feedItems", function (items) {
    return items.map((p) => { let t; try { t = p.templateContent; } catch (e) { t = "none"; } return p.url + "=" + t; }).join("");
  });
  const read = (item) => { try { return item.templateContent; } catch (e) { return "none"; } };
  c.addFilter("helperContent", (item) => read(item));
  c.addShortcode("plainItems", (items) => items.map((p) => p.templateContent).join(""));
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
