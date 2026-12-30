const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "../abs1572-notarget-file/vendor/a.css")]: "o.css" });
  return { dir: { input: "src" } };
};
