module.exports = (c) => {
c.on("eleventy.before", () => { c.addPlugin((x) => x.addCollection("bc", () => [1, 2])); });
};
