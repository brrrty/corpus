import { RenderPlugin } from "@11ty/eleventy";
export default (c) => {
  c.addPlugin(RenderPlugin);
  c.addFilter("renderContent", (s) => `SYNC:${s}`);
  return { dir: { input: "src" } };
};
