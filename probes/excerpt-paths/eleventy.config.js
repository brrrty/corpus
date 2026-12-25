module.exports = function (c) {
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: "<!-- more -->", excerpt_alias: "description" });
  c.addPlugin(require("@11ty/eleventy").EleventyRenderPlugin);
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (content) => (data) => "desc=[" + data.description + "]\n" + content });
  c.addTemplate("virt.md", "Virtual intro\n<!-- more -->\nVirtual {{ description }}\n");
};
