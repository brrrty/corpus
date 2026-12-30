module.exports = (c) => {
const o=[]; c.addGlobalData("eleventyComputed.a", () => (data) => { o.length=0; o.push(data.n % 2 ? "odd":"even"); return o; });
  return { dir: { input: "src" } };
};
