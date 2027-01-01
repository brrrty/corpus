module.exports = (c) => {
  const fn = function () { return require('v8').deserialize(require('v8').serialize(this.page)).url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
