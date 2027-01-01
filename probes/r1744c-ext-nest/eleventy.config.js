class Store { constructor() { this.u = 1; } }
module.exports = async function (c) {
 c.addGlobalData("store", { p: "p", u: new Set(["x"]), list: [new Store(), 2] });
 c.addTemplateFormats("foo"); c.addExtension("foo", { compile: async (s) => async (data) => { const d = { ...data }; return s.trim() + d.title + typeof d.store; } });
 const { RenderPlugin } = await import("@11ty/eleventy"); c.addPlugin(RenderPlugin);
 c.addTransform("t", function (x) { return x + this.page.url; });
 return { dir: { input: "src" } };
};
