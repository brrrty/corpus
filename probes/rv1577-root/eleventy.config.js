const path = require("path");
module.exports = (c) => {
  c.addPassthroughCopy(__dirname);
  return { dir: { input: "src" } };
};
