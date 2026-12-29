
module.exports = { origin: (data) => data.page.filePathStem.startsWith("/p/")
  ? ({ data: { settings: { iso: { slug: "iso-100", readable: "100" } }, title: "T" } }) : null };
