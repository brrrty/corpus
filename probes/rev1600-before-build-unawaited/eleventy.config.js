module.exports = (c) => {
c.on("beforeBuild", () => { setTimeout(() => c.addCollection("bc", () => [1, 2]), 0); });
c.on("eleventy.before", async () => { await new Promise((r) => setTimeout(r, 30)); });
};
