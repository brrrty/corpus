const s = require("../k.js");
module.exports = { eleventyComputed: { got: (data) => { s.k = data.refs[0].author; s.k.url = "new"; return 1; } } };
