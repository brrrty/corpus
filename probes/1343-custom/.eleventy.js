module.exports = function (c) {
  c.addTemplateFormats("txt,gd,pl");
  c.addExtension("txt", {
    compile: (s, inputPath) => function (d) { return "RAW[" + s + "]|" + inputPath + "|" + d.a + "|" + d.b + "|" + d.page.templateSyntax; },
  });
  c.addExtension("gd", {
    outputFileExtension: "css",
    getData: function (inputPath) { return { a: "getData", g: inputPath }; },
    compile: (s) => (d) => s + "|" + d.a + "|" + d.g + "|" + d.b,
  });
  c.addTemplate("c.txt", "{{ page.url }}", {});
  c.addTemplate("fm.txt", "---\na: front\nb: front\nlayout: l.njk\n---\nbody {{ a }}", { b: "virtual" });
  c.addTemplate("perm.txt", "p", { permalink: "/x/{{ a }}.html", a: "A" });
  c.addTemplate("over.txt", "{{ a }}", { templateEngineOverride: "njk", a: "over" });
  c.addTemplate("g.gd", "---\na: front\n---\ng", { a: "virtual", b: "vb" });
  c.addTemplate("empty.txt", "", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
