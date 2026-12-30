module.exports = (c) => {
  const lib = { disable() {}, set() {}, tag: "", render(s) { return this.tag + s; } };
  c.setLibrary("md", lib);
  c.amendLibrary("md", (l) => { l.tag += "early "; });
  c.on("eleventy.extensionmap", () => { c.amendLibrary("MD", (l) => { l.tag += "late "; }); });
};
