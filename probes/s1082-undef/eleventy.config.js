module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_alias: 'ex' });
  c.setFrontMatterParsingOptions({ excerpt_alias: undefined, excerpt_separator: undefined });
};
