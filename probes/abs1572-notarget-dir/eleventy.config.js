const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "vendor"));
  return { dir: { input: "src" } };
};
