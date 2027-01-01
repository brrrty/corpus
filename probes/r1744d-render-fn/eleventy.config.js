module.exports = function (c) {
 c.addGlobalData("env", () => new Map([["a", new Set([1])]]));
 c.addShortcode("card", function (t) { return t + Object.keys({ ...this.ctx }).length.toString().slice(0,0); });
 return { dir: { input: "src" } };
};
