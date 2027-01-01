import { RenderPlugin } from "@11ty/eleventy";
export default (c) => {
  c.addPlugin(RenderPlugin);
  c.addPlugin((c) => { c.addAsyncFilter("renderContent", async (s) => `ASYNC:${s}`); });
  return { dir: { input: "src" } };
};
