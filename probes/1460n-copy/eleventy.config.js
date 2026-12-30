const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/a.css")]: "css/a.css" });
  c.addPassthroughCopy({ [path.join(__dirname, "vendor") + "/"]: "all" });
  return { dir: { input: "src" } };
};
