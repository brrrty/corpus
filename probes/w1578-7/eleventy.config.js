class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", 10n);
  c.addPreprocessor("drafts", "*", (data) => { data.seen = "s"; if (data.draft) return false; });
  return { dir: { input: "src" } };
};
