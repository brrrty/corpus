class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
 c.addGlobalData("store", new Map([["a", new Set([1])],["b", new Set([2])]]));
 
 return { dir: { input: "src" } };
};
