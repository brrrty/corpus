module.exports = (c) => {
const o={}; c.addGlobalData("eleventyComputed.a", () => (data) => { o.v = data.n % 2; return o; });
  return { dir: { input: "src" } };
};
