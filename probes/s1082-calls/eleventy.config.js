module.exports = function (c) {
  c.addPlugin((p) => { p.setFrontMatterParsingOptions({ excerpt_alias: 'ex' }); });
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: 'AA', excerpt_alias: 'title' });
  c.setFrontMatterParsingOptions({ excerpt_separator: 'BB' });
};
