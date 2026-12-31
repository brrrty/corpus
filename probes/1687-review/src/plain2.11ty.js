exports.render = function (d) {
  const all = d.collections.enPosts;
  return ["fr", "en", undefined].map((l) => `${l}: ${this.getPreviousCollectionItem(all, d.collections.all.find((i) => i.url === "/en/p2/").page, l)?.url}`).join("\n") + `\nown: ${this.getCollectionItem(all)?.url}`;
};
