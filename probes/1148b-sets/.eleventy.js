module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.dataFilterSelectors && c.dataFilterSelectors.add("x");
    c.setUseGitIgnore && c.setUseGitIgnore(false);
    c.setDataDeepMerge && c.setDataDeepMerge(false);
  });
};
