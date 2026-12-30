module.exports = (c) => {
  c.on("eleventy.directories", () => { c.addDataExtension("txt2", (s) => ({ v: s.trim() })); });
};
