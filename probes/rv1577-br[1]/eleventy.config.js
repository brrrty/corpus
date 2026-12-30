const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/a.css")]: "one.css" });
  c.addPassthroughCopy(path.join(__dirname, "vendor/sub"));
  return { dir: { input: "src" } };
};
