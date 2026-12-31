module.exports = (c) => {
c.on("eleventy.before", () => { c.ignores.add("skip.njk"); });
};
