module.exports = (c) => {
  c.amendLibrary("md", (md) => { md.set({ html: true }); });
  c.on("eleventy.config", () => { c.amendLibrary("md", (md) => { md.set({ breaks: true }); }); });
};
