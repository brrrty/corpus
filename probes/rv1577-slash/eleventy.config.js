const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(path.join(__dirname, "vendor") + "/");
  c.addPassthroughCopy({ [__dirname + "//vendor/a.css"]: "/s/a.css" });
  return { dir: { input: "src" } };
};
