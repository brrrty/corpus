module.exports = (c) => { c.addFilter("later", async (s) => s + "!"); c.addNunjucksAsyncShortcode("fetch", async (s) => "f" + s); return { dir: { input: "src" } }; };
