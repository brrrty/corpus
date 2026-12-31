module.exports = function (c) {
  c.addTemplateFormats("css2");
  c.addExtension("css2", {
    outputFileExtension: "css",
    useLayouts: false,
    compile: (t) => async () => t.toUpperCase(),
    compileOptions: {
      permalink: (contents, inputPath) => {
        console.log("HOOK", typeof contents, JSON.stringify(contents), inputPath);
        return "/from-hook/" + require("path").basename(inputPath) + ".css";
      },
    },
  });
  return { dir: { input: "src", output: "_site" } };
};
