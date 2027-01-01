module.exports = function (c) {
  c.addGlobalData("store", new Set(["x"]));
  
  return { dir: { input: "src" } };
};
