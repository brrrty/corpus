module.exports = (c) => {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("inner", (l) => { l[0].push(9); return ""; });
  c.addFilter("quote", (s) => `(${s})`);
  c.addPairedShortcode("box", (s) => `<${s}>`);
  c.addNunjucksGlobal("gpush", (l) => { l.push(9); return ""; });
  return { dir: { input: "src" } };
};
