module.exports = function (c) {
  c.addPassthroughCopy("src/admin");
  c.addTransform("slow", async function (content) {
    await new Promise((r) => setTimeout(r, 500));
    return content.replace(/\n/g, "");
  });
  return { dir: { input: "src", output: "_site" } };
};
