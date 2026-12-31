module.exports = (c) => {
c.addUrlTransform(({ url }) => undefined);
c.on("eleventy.before", () => { c.addUrlTransform(({ url }) => "/a" + url); c.addUrlTransform(({ urlStem }) => urlStem + "b/"); });
};
