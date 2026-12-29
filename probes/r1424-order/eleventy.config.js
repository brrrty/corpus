module.exports = (c) => { c.addTransform("z", (s) => s + "z"); c.addTransform("1", (s) => s + "1"); c.addTransform("a", (s) => s + "a"); return { dir: { input: "src" } }; };
