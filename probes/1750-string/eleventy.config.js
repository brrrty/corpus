module.exports = function (c) {
  c.addBundle("css", { transforms: [(s) => "/*t*/" + s], toFileDirectory: "bundle" });
  c.addTemplateFormats("box");
  c.addExtension("box", { outputFileExtension: "html", compile: async function (s) { return async (data) => {
    const css = this.config.javascriptFunctions.css; const u = data.page.url;
    css(" .a{}\n", "x", u); css(".b{}, .c{}", undefined, u); css([".b{}, .c{}"], undefined, u);
    return s; }; } });
};
