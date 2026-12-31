module.exports = (c) => {
c.on("eleventy.before", () => { Promise.resolve().then(() => c.addCollection("bc", () => [1, 2])); });
};
