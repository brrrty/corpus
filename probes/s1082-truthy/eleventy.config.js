module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: 1, excerpt_alias: 'ex' });
  c.setFrontMatterParsingOptions({ excerpt: {} });
};
