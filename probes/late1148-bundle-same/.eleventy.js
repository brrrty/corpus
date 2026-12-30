module.exports = (c) => {
  c.addBundle("css");
  c.on("eleventy.config", () => { c.addBundle("css", { transforms: [() => "late"] }); });
};
