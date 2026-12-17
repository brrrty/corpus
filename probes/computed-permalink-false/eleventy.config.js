module.exports = function (c) {
  c.addGlobalData("eleventyComputed.permalink", () => (data) => {
    const stem = data.page.filePathStem;
    const own = data.permalink;
    let r;
    if (stem.startsWith("/g2/")) {
      r = own !== undefined && own !== "" ? own : false;
    } else if (stem.startsWith("/g1/")) {
      r = false;
    } else if (stem.startsWith("/g/")) {
      r = own !== undefined && own !== "" ? own : false;
    }
    console.log("COMPUTED", JSON.stringify(stem), "own=" + JSON.stringify(own), "->", JSON.stringify(r));
    return r;
  });
  return { dir: { input: "src", output: "_site" } };
};
