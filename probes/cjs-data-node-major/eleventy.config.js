const { DateTime } = require("luxon");
module.exports = async function (c) {
  c.addGlobalData("thisMonth", function () { return DateTime.local().monthLong.toLocaleLowerCase(); });
  c.addShortcode("currentMonth", () => `${DateTime.local().monthLong}`);
  c.setUseGitIgnore(false);
};
module.exports.config = { templateFormats: ["md", "njk", "html"], markdownTemplateEngine: "njk", htmlTemplateEngine: "njk", dir: { input: "src", output: "_site" } };
