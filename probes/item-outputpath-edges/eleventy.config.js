module.exports = function (c) {
  c.addCollection("w", (col) => {
    for (const p of col.getAllSorted()) {
      if (p.fileSlug === "off") p.outputPath = "./_site/off.html";
      if (p.fileSlug === "flag") p.outputPath = "./_site/moved-flag";
      if (p.fileSlug === "paged") { p.outputPath = "./_site/paged-moved.html"; p.data.mark = "M" + p.data.pagination.pageNumber; }
      if (p.fileSlug === "tx") p.outputPath = "./_site/tx.txt";
    }
    return [];
  });
  c.addTransform("t", function (content, o) { return `${content}[${o}]`; });
  return { dir: { input: "src" } };
};
