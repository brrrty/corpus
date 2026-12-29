// What a JavaScript reader can tell about a key.
module.exports = (d, k = "title") => {
  const own = Object.getOwnPropertyDescriptor(d, k);
  const { [k]: one, ...rest } = d;
  let inFor = false;
  for (const x in d) if (x === k) inFor = true;
  const s = (v) => (Array.isArray(v) ? `[${v}]` : v instanceof Date ? "date" : v && typeof v === "object" ? "obj" : String(v));
  return [k, s(d[k]), s({ ...d }[k]), s(Object.assign({}, d)[k]), Object.keys(d).includes(k), Object.entries(d).some(([x]) => x === k), inFor, k in d, Object.prototype.hasOwnProperty.call(d, k), Object.getOwnPropertyNames(d).includes(k), own === undefined ? "nodesc" : own.enumerable, s(one), k in rest].join("|");
};
