const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "src/img"));
  return { dir: { input: "src" } };
};
