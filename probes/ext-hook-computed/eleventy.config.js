module.exports = function (c) {
  c.addTemplateFormats("css2");
  c.addExtension("css2", {
    outputFileExtension: "css",
    useLayouts: false,
    compile: (t) => async () => t.toUpperCase(),
    compileOptions: {
      permalink: (contents, inputPath) => {
        console.log("HOOK", typeof contents, JSON.stringify(contents), inputPath);
        if (inputPath.includes("/f/")) return "/from-hook/" + require("path").basename(inputPath) + ".css";
      },
    },
  });
  // Computed string permalink for h1/, computed false for others under e/.
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const stem = data.page.filePathStem;
    const r = stem.startsWith("/h1/") ? "/computed" + stem + ".css" : undefined;
    console.log("COMPUTED", stem, "->", r);
    return r;
  });
  return { dir: { input: "src", output: "_site" } };
};
