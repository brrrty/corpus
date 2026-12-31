module.exports = (c) => {
c.on("eleventy.config", () => { c.addDataExtension("txt2", () => ({ v: "init" })); });
c.on("eleventy.before", () => { c.addDataExtension("txt2", (s) => ({ v: s.trim() })); });
};
