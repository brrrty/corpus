import { RenderPlugin } from "@11ty/eleventy";
export default (c) => {
  c.addPlugin((c) => { c.addFilter("renderContent", (s) => `SYNC:${s}`); });
  c.addPlugin(RenderPlugin);
  return { dir: { input: "src" } };
};
