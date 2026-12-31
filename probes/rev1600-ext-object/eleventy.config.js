module.exports = (c) => {
c.addDataExtension("txt2", () => ({ v: "early" }));
c.on("eleventy.before", () => { c.addDataExtension("txt2", { read: false, parser: (p) => ({ v: require("path").basename(p) }) }); });
};
