module.exports = (c) => {
const { addCollection } = c;
c.on("eleventy.before", () => { addCollection.call(c, "bc", () => [1, 2]); });
};
