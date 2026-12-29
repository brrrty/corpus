const see = require("./see.js");
module.exports = function (c) {
  c.addShortcode("ctxkeys", function () { return this.ctx ? see(this.ctx) : "noctx"; });
  c.addTemplateFormats("foo");
  c.addExtension("foo", { compile: (input) => (data) => (input.includes("/") ? input : `${input.trim()} ${see(data)}`) });
  return { dir: { input: "src" } };
};
