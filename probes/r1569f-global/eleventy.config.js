module.exports = function (c) {
  let map;
  const list = ["x"]; const obj = { n: 1, deep: { k: ["y"] } };
  c.addGlobalData("list", list);
  c.addGlobalData("obj", obj);
  c.addGlobalData("fnlist", () => list);
  c.addFilter("touch", (u) => { list.push(u); obj.deep.k.push("z"); return ""; });
  return { dir: { input: "src" } };
};
