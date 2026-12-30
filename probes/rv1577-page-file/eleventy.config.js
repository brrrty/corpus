const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "src/page.html"));
  return { dir: { input: "src" } };
};
