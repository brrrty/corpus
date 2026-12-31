module.exports = (c) => {
c.addCollection("bc", () => [1]);
c.on("eleventy.before", () => { try { c.addCollection("bc", () => [1, 2]); } catch {} });
};
