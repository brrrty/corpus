module.exports = (c) => { c.addTransform("t", function (s) { return this.page.url === "/post/" ? undefined : s; }); return { dir: { input: "src" } }; };
