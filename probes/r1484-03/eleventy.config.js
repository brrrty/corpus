module.exports = function (c) {
  let kept;
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setK", (o) => { o.k = "x"; return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("keep", (l) => { kept = l; return ""; });
  c.addFilter("keepRet", (l) => { kept = l; return l; });
  c.addFilter("keepAsync", async (l) => { await 1; kept = l; return ""; });
  c.addFilter("keepWrap", (l) => { kept = { l }; return ""; });
  c.addFilter("keepRead", (l) => { kept = l; return l.length; });
  c.addShortcode("keepS", (l) => { kept = l; return ""; });
  c.addShortcode("keepCtx", function () { kept = this.ctx.nums.list; return ""; });
  // Before anything is kept, which 11ty's order never has, it gives what no page can show.
  c.addFilter("read", (how) => (kept === undefined ? Symbol("nothing kept") : String(new Function("kept", `return ${how}`)(kept))));
  c.addFilter("items", (l) => l.map((o) => o));
  c.addFilter("as", (l) => l.map((o) => o.a).join());
  return { dir: { input: "src" } };
};
