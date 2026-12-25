module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, delimiters: ["+++", "+++"] });
  c.setFrontMatterParsingOptions({ delimiters: ["---", "---"] });
};
