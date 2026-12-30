const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "vendor/**/*.txt"));
  c.addPassthroughCopy(path.join(__dirname, "src/img/*.txt"));
  return { dir: { input: "src" } };
};
