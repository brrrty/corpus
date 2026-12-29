module.exports = { origin: (data) => data.page.inputPath.includes("/posts/")
  ? ({ data: { settings: { iso: { slug: "iso-100", readable: "100" } }, list: [{ a: 1 }], title: "T" } })
  : null };
