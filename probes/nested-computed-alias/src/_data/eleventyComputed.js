const info = require("../../lib/info.js");
const of = (data) => (data.page.filePathStem.startsWith("/photos/") ? info(data.page.fileSlug === "p3" ? "p1" : data.page.fileSlug) : null);
module.exports = { origin: of, lens: (data) => data.origin && data.origin.data.set.lens, size: (data) => data.origin && Object.keys(data.origin.data.set.lens).length };
