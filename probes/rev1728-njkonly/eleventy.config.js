import { RenderPlugin } from "@11ty/eleventy";
export default (c) => {
  c.addPlugin(RenderPlugin);
  c.addPlugin((c) => { c.addNunjucksFilter("renderContent", (s) => `NJK:${s}`); });
  return { dir: { input: "src" } };
};
