module.exports = (c) => {
const s={n:"x",hits:0}; c.addGlobalData("eleventyComputed.a", () => (data) => { s.hits++; return [s]; });
  return { dir: { input: "src" } };
};
