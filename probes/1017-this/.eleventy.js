const fs = require("fs");
module.exports = function (c) {
  const early = ["inputPathToUrl", "renderTransforms", "serverlessUrl", "slugify", "getCollectionItemIndex"];
  const at = early.map((n) => {
    let v;
    try { v = typeof (c.getFilter && c.getFilter(n)); } catch (e) { v = "throws"; }
    return n + ":" + v;
  });
  c.addFilter("keepLang", (l) => l);
  c.addShortcode("greet", (n) => `hi ${n}`);
  if (c.addGlobalData) c.addGlobalData("early", at.join(" "));
  return { dir: { input: "src" } };
};
