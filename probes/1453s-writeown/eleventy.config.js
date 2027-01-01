const by = (l) => l.sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
module.exports = (c) => {
  c.addCollection("c", (api) => by(api.getFilteredByTag("post")).map((p) => p.extra));

  return { dir: { input: "src" } };
};
