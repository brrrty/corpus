module.exports = { copy: ["c"], eleventyComputed: {
  arr: (d) => d.arr, obj: (d) => d.obj, gobj: (d) => d.gobj, str: (d) => d.str,
  cond: (d) => (d.it === "p" ? d.cond : ["y"]), copy: (d) => [...d.copy],
} };
