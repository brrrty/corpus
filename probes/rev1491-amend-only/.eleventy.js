module.exports = (c) => {
  c.on("eleventy.config", () => { c.amendLibrary("md", (md) => { md.set({ breaks: true }); }); });
};
