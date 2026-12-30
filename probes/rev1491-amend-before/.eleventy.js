module.exports = (c) => {
  c.amendLibrary("md", (md) => { md.set({ html: true }); });
  c.on("eleventy.before", () => { c.amendLibrary("md", (md) => { md.set({ breaks: true }); }); });
};
