export default function (eleventyConfig) {
  eleventyConfig.addTemplateFormats("vto");
  eleventyConfig.addExtension("vto", { compile: (src) => async (data) => src.toUpperCase() + (data.title || "") });
  return { markdownTemplateEngine: "vto", htmlTemplateEngine: "vto", dir: { input: "src" } };
}
