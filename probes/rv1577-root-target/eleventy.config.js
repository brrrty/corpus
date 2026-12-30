const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [__dirname]: "all" });
  return { dir: { input: "src" } };
};
