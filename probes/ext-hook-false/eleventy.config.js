module.exports = function (c) {
  c.addTemplateFormats("css2");
  c.addExtension("css2", {
    outputFileExtension: "css",
    useLayouts: false,
    compile: function (inputContent, inputPath) {
      return async () => inputContent.toUpperCase();
    },
    compileOptions: {
      permalink: (contents, inputPath) => {
        console.log("HOOK", typeof contents, JSON.stringify(contents), inputPath);
        if (inputPath.includes("/_")) return false;
      },
    },
  });
  c.addTemplateFormats("css3");
  c.addExtension("css3", { outputFileExtension: "css", useLayouts: false, compile: (t) => async () => t.toUpperCase() });
  // Like a plugin that gives pages outside some folders `permalink: false`.
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const stem = data.page.filePathStem;
    const r = stem.startsWith("/h1/") ? false : undefined;
    console.log("COMPUTED", stem, "->", r);
    return r;
  });
  return { dir: { input: "src", output: "_site" } };
};
