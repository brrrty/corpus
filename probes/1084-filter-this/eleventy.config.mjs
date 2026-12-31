export default function (c) {
  const keys = function () { return Object.keys(this).join(); };
  const forIn = function () { const k = []; for (const x in this) k.push(x); return k.join(); };
  const spread = function () { return Object.keys({ ...this }).join(); };
  const has = function () { return ['env', 'ctx', 'blocks', 'exported', 'page', 'eleventy'].map((k) => `${k}:${k in this}:${Object.hasOwn(this, k)}`).join(); };
  for (const [n, f] of Object.entries({ keys, forIn, spread, has })) {
    c.addFilter(n, f);
    c.addShortcode(n + 'Short', f);
    c.addPairedShortcode(n + 'Pair', f);
  }
  return { dir: { input: 'src' } };
}
