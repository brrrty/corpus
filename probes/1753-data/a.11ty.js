module.exports = class {
  data() { return { permalink: function () { return typeof this?.css === "function" ? "has.txt" : "hasnt.txt"; }, eleventyComputed: { k: function () { return typeof this?.css; } } }; }
  render(d) { return d.k; }
};
