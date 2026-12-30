const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy({ [path.join(__dirname, "../abs1572-outside-src.css")]: "o.css" });
  return { dir: { input: "src" } };
};
