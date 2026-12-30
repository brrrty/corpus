const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/!(a).css")]: "e" });
  return { dir: { input: "src" } };
};
