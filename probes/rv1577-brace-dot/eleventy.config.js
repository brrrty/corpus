const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "vendor/{a,.h}.css"));
  return { dir: { input: "src" } };
};
