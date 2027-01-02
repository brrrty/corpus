export default function (c) {
  c.addTemplateFormats("vto");
  c.addExtension("vto", { compile: (src, path) => async (data) => "[" + path + "|" + String(data.title) + "|" + src.toUpperCase().replace("CONTENT", () => data.content) + "]\n" });
  return { dir: { input: "src" }, htmlTemplateEngine: "vto" };
}
