module.exports = (c) => {
c.on("eleventy.before", () => { c.addDataExtension("json", () => ({ v: "mine" })); });
};
