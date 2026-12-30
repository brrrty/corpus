const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "node_modules/pkg/*.css")]: "nm" });
  c.addPassthroughCopy({ [path.join(__dirname, "node_modules/pkg/")]: "nmd" });
  return { dir: { input: "src" } };
};
