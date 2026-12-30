module.exports = (c) => {
  const o = {};
  const set = (v) => () => { o.v = v; return o; };
  c.addGlobalData("eleventyComputed", { a: set(0), b: set(1), d: set(0) });
  return { dir: { input: "src" } };
};
