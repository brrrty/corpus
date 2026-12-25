// The copy of 11ty that is running, not one the site installed.
const TemplateContent = require(require("node:path").join(require("node:fs").realpathSync(process.argv[1]), "../src/TemplateContent"));
module.exports = (c) => {
  TemplateContent.prototype._renderFunction = async function (fn, ...args) {
    const mixins = Object.assign({}, this.config.javascriptFunctions);
    return fn.call(mixins, ...args, this);
  };
  c.addTemplateFormats("foo");
  c.addExtension("foo", {
    outputFileExtension: "css",
    compileOptions: {
      permalink: async (link, inputPath, template) => {
        const text = await template.inputContent;
        return (data) => `${data.page.filePathStem}-${text.trim().length}.css`;
      },
    },
    compile: (text) => () => text,
  });
  return { dir: { input: "src" } };
};
