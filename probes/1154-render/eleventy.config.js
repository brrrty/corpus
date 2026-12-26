module.exports = (c) => { c.addPlugin(require("@11ty/eleventy").RenderPlugin); c.addLiquidTag("hi", () => ({ render: (ctx) => "HI" + (ctx.getSync(["v"]) || "") })); };
