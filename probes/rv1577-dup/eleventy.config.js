const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ "vendor/a.css": "x.css" });
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/a.css")]: "x.css" });
  return { dir: { input: "src" } };
};
