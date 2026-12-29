const made = {};
module.exports = { origin: (data) => data.page.filePathStem.startsWith("/p/")
  ? (made.o ??= { data: { settings: { iso: { slug: "iso-100", readable: "100" } }, title: "T" } }) : null };
