class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", process.env);
  
  return { dir: { input: "src" } };
};
