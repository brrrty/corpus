module.exports = function (c) {
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    if (data.permalink !== undefined && data.permalink !== "") return data.permalink;
    if (typeof data.page.filePathStem === "string" && data.page.filePathStem.startsWith("/g/")) return false;
    return undefined;
  });
  return { dir: { input: "src", output: "_site" } };
};
