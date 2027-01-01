class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
 c.addGlobalData("store", { p: "p", u: new Set(["x"]), list: [new Store(), 2] });
 
 return { dir: { input: "src" } };
};
