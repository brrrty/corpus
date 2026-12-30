const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [__dirname + "/src/../vendor"]: "v" }, { filter: ["**/*.css"] });
  c.addPassthroughCopy({ [path.join(__dirname, "nothere.css")]: "n.css" });
  return { dir: { input: "src" } };
};
