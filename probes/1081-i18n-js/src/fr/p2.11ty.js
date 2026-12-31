exports.render = function (d) {
  const pick = (re) => d.collections.all.filter((i) => re.test(i.inputPath)).sort((a, b) => (a.inputPath < b.inputPath ? -1 : 1));
  const all = pick(/\/en\/p\d/);
  const mixed = pick(/\/en\/(only|p2)\./);
  const out = [];
  const line = (k, v) => out.push(`${k}: ${v?.url}`);
  line("prev", this.getPreviousCollectionItem(all));
  line("own", this.getCollectionItem(all));
  line("next", this.getNextCollectionItem(all));
  line("untranslated", this.getPreviousCollectionItem(mixed));
  line("lang-arg", this.getPreviousCollectionItem(all, undefined, "fr"));
  this.collections = d.collections;
  line("prev-with-all", this.getPreviousCollectionItem(all));
  line("own-with-all", this.getCollectionItem(all));
  line("lang-arg-with-all", this.getPreviousCollectionItem(all, undefined, "fr"));
  this.collections = undefined;
  return out.join("\n");
};
