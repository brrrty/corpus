module.exports = (c) => { c.addTransform("t", function (s) { if (this.page.url === "/post/" && !s.includes("zz")) throw new Error("boom"); return s; }); return { dir: { input: "src" } }; };
