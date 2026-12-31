module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  try { c.addPlugin(require("@11ty/eleventy").RenderPlugin); } catch (e) {}
  return { dir: { input: "src" } };
};
