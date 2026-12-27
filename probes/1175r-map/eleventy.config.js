const ejs = require("@11ty/eleventy-plugin-ejs");
module.exports = (c) => {
  c.addPlugin(ejs);
  return { dir: { input: "src" } };
};
