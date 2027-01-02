module.exports = class {
  data() { return { permalink: "/feed.txt", eleventyExcludeFromCollections: true }; }
  render(d) {
    const all = [...d.collections.all].reverse();
    const excerpt = (p) => { try { return p.templateContent.slice(0, 8); } catch (e) { return ""; } };
    return all.slice(1).map((p) => p.url + "=" + excerpt(p)).join("\n") + "\n" + all[0].templateContent;
  }
};
