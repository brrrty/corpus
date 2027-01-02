module.exports = (c) => {
  c.addFilter("keynames", (o) => (o ? Object.keys(o).join(",") : String(o)));
  c.addFilter("jsond", (o) => JSON.stringify(o));
  c.addFilter("raws", (items) => items.map((i) => i.inputPath + ":" + ("rawInput" in i) + ":" + ("rawInput" in i.data.page)).join(" "));
  c.addShortcode("tp", function () { return this.page ? Object.keys(this.page).join(",") + " " + this.page.outputPath : "no page"; });
  c.addCollection("sorted", (api) => api.getFilteredByTag("t").filter((i) => i.outputPath).sort((a, b) => (a.outputPath < b.outputPath ? -1 : 1)));
  c.addTransform("t", function (x, o) { return x + "[T " + o + "]"; });
  c.addLinter("l", function (x, i, o) { console.log("LINT " + i + " " + o); });
  return { dir: { input: "src", output: "./_site/./sub//deep/" } };
};
