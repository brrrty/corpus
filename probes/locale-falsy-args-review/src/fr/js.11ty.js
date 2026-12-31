const vals = [undefined, null, false, "", 0, -0, NaN, "0", 1, "fr"];
exports.data = { tags: "post" };
exports.render = function (data) {
  const t = this;
  const get = (f, v) => { try { return JSON.stringify(f(v)); } catch { return "throws"; } };
  const line = (name, f) => vals.map((v) => `${name} ${Object.is(v, -0) ? "-0" : typeof v + ":" + v} = ${get(f, v)}`).join("\n");
  return [
    line("url", (v) => t.locale_url("/js/", v)),
    line("links", (v) => t.locale_links(v)),
    line("page", (v) => t.locale_page(data.page, v).url),
    line("item", (v) => t.getCollectionItem(data.collections.post, data.page, v)?.url),
    ["/js/", "/n/", "/l/"].map(t.locale_url).join(" "),
  ].join("\n");
};
