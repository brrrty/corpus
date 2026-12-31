module.exports = (c) => {
c.on("eleventy.before", async () => { await new Promise((r) => setTimeout(r, 20)); c.addCollection("bc", () => [1, 2]); });
};
