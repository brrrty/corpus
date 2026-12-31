module.exports = (c) => {
c.addShortcode("s", () => { c.addCollection("bc", () => [1, 2]); return "s"; });
};
