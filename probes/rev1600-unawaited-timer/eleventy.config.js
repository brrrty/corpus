module.exports = (c) => {
c.on("eleventy.before", () => { setTimeout(() => c.addCollection("bc", () => [1, 2]), 0); });
};
