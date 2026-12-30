const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "vendor/**/*.*")]: "g" });
  return { dir: { input: "src" } };
};
