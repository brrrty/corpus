module.exports = (c) => { c.addFilter("giveErr", (v) => new TypeError("a <b> " + v)); c.addNunjucksFilter("list", () => [new Error("x"), "y"]); return { dir: { input: "src" } }; };
