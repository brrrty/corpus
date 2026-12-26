module.exports = (c) => {
  c.addFilter("backs", (l) => l.map((p) => (p.data.back ?? []).join("+")).join(";"));
  c.addShortcode("mine", function () { return String((this.ctx?.back ?? []).join("+")); });
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) {
      if ((data.links ?? []).includes(Number(p.fileSlug.slice(1)))) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
