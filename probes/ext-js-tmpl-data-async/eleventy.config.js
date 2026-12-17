module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js",
    read: true,
    async compile(content, path) {
      if (!path.includes("src/assets/js")) return;
      return () => "X";
    },
  });
  return { dir: { input: "src", output: "_site" } };
};
