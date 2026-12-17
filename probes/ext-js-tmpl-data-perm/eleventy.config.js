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
    const s = data.page.filePathStem;
    let r;
    if (s.startsWith("/a/")) r = `/p${s}/index.html`;
    else if (s.startsWith("/c/")) r = false;
    console.log("COMPUTED", s, "->", r);
    return r;
  });
  return { dir: { input: "src", output: "_site" } };
};
