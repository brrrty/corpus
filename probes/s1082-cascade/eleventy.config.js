module.exports = function (c) {
  c.addGlobalData('meta', { g: 1, list: ['g'] });
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_alias: 'meta.list[0]' });
};
