module.exports = (c) => {
c.on("eleventy.before", () => { c.getCollections().bc = () => [1, 2]; });
};
