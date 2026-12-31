module.exports = function (c) {
  let kept;
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setK", (o) => { o.k = 9; return ""; });
  c.addFilter("setRows", (p) => { p.data.rows = [9]; return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("keep", (l) => { kept = l.filter((p) => p.url); return ""; });
  // Before anything is kept, which 11ty's order never has, it gives what no page can show.
  c.addFilter("kept", () => kept ?? Symbol("nothing kept"));
  c.addFilter("reverse2", (l) => { l.reverse(); return ""; });
  c.addFilter("setMap", (m) => { m.set("k", 9); return ""; });
  c.addFilter("js", (how) => (kept === undefined ? Symbol("nothing kept") : String(new Function("p", `return ${how}`)(kept[0]))));
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addCollection("a", (api) => { const p = api.getFilteredByTag("post")[0]; p.page.date.setUTCFullYear(1999); p.fn = () => 1; return []; });
  return { dir: { input: "src" } };
};
