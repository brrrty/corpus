module.exports = (c) => {
  c.addAsyncFilter("n", async function (s) { await 0; (this.page.notes ||= []).push(s); return s; });
  c.addAsyncShortcode("list", async function () { await 0; return (this.page.notes || []).join(); });
  return { dir: { input: "src" } };
};
