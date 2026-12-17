module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js", read: true, useLayouts: false,
    compile: async (content, path) => { if (!path.includes("src/assets/js")) return; return async () => "X"; },
  });
  c.addTransform("ident", function (content, outputPath) {
    console.log("TRANSFORM", outputPath, typeof content);
    return content;
  });
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const s = data.page.inputPath.replace("./src","").replace(/\.(js|njk)$/,"");
    if (s.startsWith("/a/") || s.startsWith("/c/")) return `/p${s}/index.html`;
    return `${s.replace(/\/index$/, "")}/index.html`;
  });
  return { dir: { input: "src", output: "_site" } };
};
