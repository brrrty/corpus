exports.render = function (d) {
  const all = d.collections.all.filter((i) => /p\d/.test(i.inputPath) && i.inputPath.includes("/en/")).sort((a, b) => (a.inputPath < b.inputPath ? -1 : 1));
  return `prev: ${this.getPreviousCollectionItem(all)?.url}\nlater: ${this.htmlBaseUrl("/a/")}\n`;
};
