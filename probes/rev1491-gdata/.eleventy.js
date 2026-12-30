module.exports = (c) => {
  c.addGlobalData("o", { a: 1 });
  c.addGlobalData("arr", [1]);
  c.on("eleventy.config", () => { c.addGlobalData("o", { b: 2 }); c.addGlobalData("arr", [2, 3]); });
};
