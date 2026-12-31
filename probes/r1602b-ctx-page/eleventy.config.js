module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addShortcode("sc", function () { return this.ctx && this.ctx.page ? this.ctx.page.fileSlug + this.ctx.page.url : "nopage"; });
  return { dir: { input: "src" } };
};
