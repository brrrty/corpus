module.exports = function (c) {
  c.addCollection("w", (col) => {
    for (const p of col.getAllSorted()) {
      if (p.fileSlug === "r") p.outputPath = "./_site/_redirects";
    }
    return [];
  });
  c.addTransform("t", function (content, o) { return `${content}[${o}]`; });
  return { dir: { input: "src" } };
};
