const info = require("../../lib/info.js");
module.exports = { origin: (data) => (data.page.filePathStem.startsWith("/photos/") ? info(data.page.fileSlug === "p3" ? "p1" : data.page.fileSlug) : null) };
