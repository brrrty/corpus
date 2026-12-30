const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [__dirname + "/src/../vendor/*.css"]: "d" });
  return { dir: { input: "src" } };
};
