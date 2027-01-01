module.exports = function (c) {
 c.addGlobalData("env", () => new Map([["a", new Set([1])]]));
 
 return { dir: { input: "src" } };
};
