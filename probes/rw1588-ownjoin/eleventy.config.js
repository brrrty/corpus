module.exports = (c) => {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("inner", (l) => { l[0].push(9); return ""; });
  c.addFilter("lastin", (l) => { l[l.length - 1].push(9); return ""; });
  c.addFilter("quote", (s) => `(${s})`);
  c.addFilter("kw", (s, o) => { o.l.push(9); return ""; });
  c.addShortcode("sc", (l) => { l.push(9); return ""; });
  c.addNunjucksGlobal("gpush", (l) => { l.push(9); return ""; });
  c.addFilter("join", (l) => { l.push(9); return ""; });
  return { dir: { input: "src" } };
};
