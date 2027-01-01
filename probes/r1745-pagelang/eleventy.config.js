module.exports = (c) => {
  const fn = function (p) { return [this.page.lang,p===this.page,this.page.url].join(); };
  c.addPlugin(require('@11ty/eleventy').I18nPlugin,{defaultLanguage:'en'}); c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
