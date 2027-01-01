module.exports = function (c) {
 c.addGlobalData("env", process.env);
 c.addShortcode("card", function (t) { return t + Object.keys({ ...this.ctx }).length.toString().slice(0,0); });
 return { dir: { input: "src" } };
};
