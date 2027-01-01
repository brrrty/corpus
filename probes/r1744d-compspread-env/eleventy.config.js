module.exports = function (c) {
 c.addGlobalData("env", process.env);
 
 return { dir: { input: "src" } };
};
