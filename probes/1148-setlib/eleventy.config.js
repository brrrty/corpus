module.exports = (c) => {
  c.on("eleventy.config", () => { c.setLibrary("md", { render: () => "late library" }); });
};
