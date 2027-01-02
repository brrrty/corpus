module.exports = c => {
  c.addTemplate("v.njk", "---js\n{ pagination: { data: \"list\", size: 1, alias: \"it\" }, list: [\"x\",\"y\"], permalink: (d) => \"g/\" + d.it + \"/\", eleventyComputed: { t: (d) => d.it + \"!\" } }\n---\n{{ it }} {{ t }}", {});
  c.addTemplate("./w.liquid", "---js\nconst z = 2; function double(n) { return n * z; }\n---\n{{ z }}", {});
  c.addTemplate("q/h.html", "---javascript\n({ z: \"H\", date: new Date(\"2020-01-02\") })\n---\n{{ z }} {{ page.date | date: \"%Y\" }}", {});
  return { templateFormats: ['md','njk','liquid','html','11ty.js','txt'], dir: { input: 'src' } };
};
