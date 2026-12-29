const made = {};
module.exports = { origin: (data) => { const r = make(data); console.log("computed", data.page.inputPath, JSON.stringify(data.page.filePathStem), r === null); return r; } };
const make = (data) => data.page.filePathStem.startsWith("/p/")
  ? (made.o ??= { data: { settings: { iso: { slug: "iso-100", readable: "100" } }, title: "T" } }) : null;
