module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  let kept = 0; c.addShortcode("keep", l => { kept = l.length; return "k"; }); c.addShortcode("seen", () => kept);
  return { dir: { input: "src" } };
};
