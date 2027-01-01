import { RenderPlugin } from "@11ty/eleventy";
export default (c) => {
  c.addPlugin(RenderPlugin);
  c.addPlugin((c) => { c.addLiquidFilter("renderContent", (s) => `LIQ:${s}`); });
  return { dir: { input: "src" } };
};
