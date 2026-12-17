module.exports = function (c) {
  c.addTemplateFormats("css2");
  c.addExtension("css2", {
    outputFileExtension: "css",
    useLayouts: false,
    compile: (t) => async () => t.toUpperCase(),
    compileOptions: {
      permalink: (contents, inputPath) => {
        console.log("HOOK", typeof contents, JSON.stringify(contents), inputPath);
      },
    },
  });
  // s/: a computed template string (not a function), with a computed function
  // elsewhere that returns undefined.
  c.addGlobalData("eleventyComputed.other", () => () => undefined);
  return { dir: { input: "src", output: "_site" } };
};
