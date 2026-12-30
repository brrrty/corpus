module.exports = (c) => {
  c.on("eleventy.extensionmap", () => { c.addDataExtension("txt2", (s) => ({ v: s.trim() })); });
};
