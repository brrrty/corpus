let done = false;
module.exports = function (eleventyConfig) {
  eleventyConfig.addFilter("up", (s) => {
    if (!done) {
      done = true;
      require("adder")();
    }
    return String(s).toUpperCase();
  });
  
  return { dir: { input: "src", includes: "_includes" } };
};
