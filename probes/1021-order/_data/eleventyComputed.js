const n = (data) => (data.collections?.copies ?? []).length;
module.exports = {
  before: () => "b",
  z: n,
  dbl: (data) => `d${data.z}`,
  tpl: "t={{ z }}",
  after: "a",
  list: ["{{ collections.copies.length }}", "x"],
  glob: n,
  cascade: n,
  deep: { a: n },
};
