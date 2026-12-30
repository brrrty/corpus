const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/a.css")]: "" });
  return { dir: { input: "src" } };
};
