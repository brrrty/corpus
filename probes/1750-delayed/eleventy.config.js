module.exports = function (c) {
  c.addBundle("css", { transforms: [(s) => "/*t*/" + s], toFileDirectory: "bundle", delayed: true });
  c.addTemplateFormats("box");
  c.addExtension("box", { outputFileExtension: "html", compile: async function (s) { return async (data) => {
    const css = this.config.javascriptFunctions.css; const u = data.page.url;
    css([".a{}", ".b{}"], "x", u); css([".a{}"], "default", u);
    return s; }; } });
};
