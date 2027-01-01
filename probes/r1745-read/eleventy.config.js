module.exports = (c) => {
  const fn = function () { return [this.page.url,this.page.fileSlug,this.page.inputPath,this.page.date.getTime(),this.page.date.toISOString(),this.page.outputPath].join(); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
