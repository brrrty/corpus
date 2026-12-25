module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: "<!-- more -->", excerpt_alias: "ex" });
  c.addFilter("src", async (all) => {
    const out = [];
    for (const i of [...all].sort((a, b) => (a.url < b.url ? -1 : 1))) out.push(i.url + " " + JSON.stringify((await i.template.read()).content));
    return out.join("\n");
  });
};
