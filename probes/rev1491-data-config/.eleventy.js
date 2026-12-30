module.exports = (c) => {
  c.on("eleventy.config", () => { c.addDataExtension("txt2", (s) => ({ v: s.trim() })); });
};
