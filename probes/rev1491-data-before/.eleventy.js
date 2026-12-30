module.exports = (c) => {
  c.on("eleventy.before", () => { c.addDataExtension("txt2", (s) => ({ v: s.trim() })); });
};
