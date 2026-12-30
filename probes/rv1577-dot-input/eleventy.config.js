const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "vendor/a.css"));
  c.addPassthroughCopy(path.join(__dirname, "vendor/sub/*.txt"));
  return { dir: { input: "." } };
};
