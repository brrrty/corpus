module.exports = function (c) {
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    // Reads its own key (the shape of a plugin that keeps a front matter permalink).
    if (data.page.filePathStem.startsWith("/g2/")) {
      if (data.permalink !== undefined && data.permalink !== "") return data.permalink;
      return false;
    }
    if (data.page.filePathStem.startsWith("/g1/")) return false;
    if (data.page.filePathStem.startsWith("/g/")) {
      if (data.permalink !== undefined && data.permalink !== "") return data.permalink;
      return false;
    }
    return undefined;
  });
  return { dir: { input: "src", output: "_site" } };
};
