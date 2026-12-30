module.exports = function (c) {
  let map;
  const list = ["x"]; const obj = { n: 1, deep: { k: ["y"] } };
  c.addGlobalData("list", list);
  c.addGlobalData("obj", obj);
  c.addGlobalData("fnlist", () => list);
  c.on("eleventy.contentMap", (m) => { for (const u in m.urlToInputPath) list.push(u); obj.n = 2; obj.deep.k.push("z"); });
  return { dir: { input: "src" } };
};
