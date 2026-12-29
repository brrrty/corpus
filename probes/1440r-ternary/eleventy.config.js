module.exports = (c) => {
  let kept = "", seen = "good", n = 0;
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("push9l", (l) => { l.push(9); return l; });
  c.addFilter("push9t", (l) => { l.push(9); return "t"; });
  c.addFilter("keep", (x) => { kept += `<${x}>`; return ""; });
  c.addFilter("kept", () => kept);
  c.addFilter("check", (x) => { if (x === undefined || x === "") seen = "bad"; return ""; });
  c.addFilter("seen", () => seen);
  c.addFilter("count", (x) => { n++; return ""; });
  c.addFilter("counted", () => n);
  c.addPairedShortcode("around", (text) => text);
  return { dir: { input: "src" } };
};
