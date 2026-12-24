const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");
module.exports = function (c) {
  c.addPlugin(EleventyHtmlBasePlugin);
  c.addCollection("moved", (col) => {
    for (const p of col.getAllSorted()) {
      if (p.fileSlug === "a") p.outputPath += "/index.html";
      if (p.fileSlug === "b") p.outputPath = p.outputPath.replace("index.html", "index.txt");
      if (p.fileSlug === "c") p.outputPath = p.outputPath.replace(".txt", ".html");
    }
    return [];
  });
  c.addCollection("again", (col) => {
    for (const p of col.getAllSorted()) if (p.fileSlug === "a") p.outputPath = p.outputPath.replace("index.html", "twice.html");
    return [];
  });
  c.addTransform("t", function (content, o) { return `${content}[${String(o).split("/").pop()}]`; });
  return { pathPrefix: "/pre/", dir: { input: "src" } };
};
