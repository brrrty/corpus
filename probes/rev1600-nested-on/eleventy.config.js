module.exports = (c) => {
c.on("eleventy.before", () => { c.on("eleventy.before", () => c.addCollection("bc", () => [1, 2])); });
};
