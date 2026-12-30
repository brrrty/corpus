module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addGlobalData("ng", "late");
    c.addNunjucksGlobal && c.addNunjucksGlobal("nn", "late");
  });
};
