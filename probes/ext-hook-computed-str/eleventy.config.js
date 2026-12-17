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
  // s/: a computed template string (not a function). n/: a raw string permalink,
  // and a computed function that returns undefined for every page.
  c.addGlobalData("eleventyComputed.other", () => () => undefined);
  return { dir: { input: "src", output: "_site" } };
};
