module.exports = (c) => {
c.addDataExtension("txt2", () => ({ v: "early" }));
c.on("eleventy.before", () => { c.addDataExtension("txt2, txt3", (s) => ({ v: s.trim() })); });
};
