module.exports = (c) => {
const m=new Map(); c.addGlobalData("eleventyComputed.a", () => (data) => { m.set(data.page.fileSlug,1); return m; }); c.addFilter("ks",(m)=>[...m.keys()].join(","));
  return { dir: { input: "src" } };
};
