class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
 c.addGlobalData("store", { p: "p", u: new Set(["x"]), list: [new Store(), 2] });
 c.addPreprocessor("a", "*", (data, content) => { const { ...k } = data; data.n = Object.keys(k).includes("store") ? 1 : 0; return content + "!"; });
 c.addPreprocessor("b", "njk,md", (data) => { data.alias = data.store; data.list = ["a"]; if (data.del) delete data.store; if (data.rep) data.store = "r"; });
 return { dir: { input: "src" } };
};
