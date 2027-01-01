// Writes src/caf\xe9.md (not valid UTF-8) here, as some checkouts can't hold the name.
const fs = require("fs");
fs.writeFileSync(Buffer.concat([Buffer.from("src/caf"), Buffer.from([0xe9]), Buffer.from(".md")]), "other\n");
module.exports = function (c) {
  return { templateFormats: ["md"], dir: { input: "src" } };
};
