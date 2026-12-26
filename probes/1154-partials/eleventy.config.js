module.exports = (c) => { c.addLiquidTag("hi", () => ({ render: () => "HI" }));
 c.addPlugin(function (cfg) { cfg.addLiquidTag("one", () => ({ render: () => "ONE" })); cfg.addLiquidTag("hi2", (l) => ({ render: async () => l.parseAndRender("{% hi %}{{ 1 | plus: 1 }}") })); });
 c.addTemplate("virt.liquid", "v {% hi %} {{ page.inputPath }}", { });
 c.addGlobalData("eleventyComputed.comp", () => "{{ title }}{% hi %}");
};
