module.exports = async function (c) {
  const { RenderPlugin } = await import("@11ty/eleventy");
  c.addPlugin(RenderPlugin);
  c.addTemplateFormats("amp.html,css");
  c.addExtension("amp.html", { compile: () => () => "AMP" });
  c.addExtension("css", { outputFileExtension: "css", compile: (s) => () => "CSS" });
  c.addExtension("mod.css", { outputFileExtension: "css", compile: (s) => () => "MOD" });
  return { dir: { input: "src" } };
};
