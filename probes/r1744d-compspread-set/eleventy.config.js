module.exports = function (c) {
 c.addGlobalData("env", new Set(["x"]));
 
 return { dir: { input: "src" } };
};
