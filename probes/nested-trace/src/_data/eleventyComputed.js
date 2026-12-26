const info = require("../../lib/info.js");
module.exports = { origin: (data) => { const s = data.page.filePathStem; const r = s.startsWith("/p/") ? info(data.page.fileSlug === "p3" ? "p1" : data.page.fileSlug) : null; console.error("TRACE computed", JSON.stringify(s), JSON.stringify(r)); return r; } };
