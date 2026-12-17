module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js",
    read: true,
    useLayouts: false,
    compile: async (content, path) => {
      if (!path.includes("src/assets/js")) return;
      return async () => "X";
    },
  });
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const s = data.page.inputPath.replace("./src","");
    let r;
    if (s.startsWith("/a/")) r = `/p${s.replace(/\.js$/,"")}/index.html`;
    else if (s.startsWith("/c/")) r = false;
    console.log("COMPUTED", data.page.inputPath, data.page.filePathStem, "->", r);
    return r;
  });
  return { dir: { input: "src", output: "_site" } };
};
