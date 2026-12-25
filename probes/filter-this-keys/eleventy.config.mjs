export default function (c) {
  c.addFilter('ff', function () { return Object.keys(this).join(); });
  return { dir: { input: 'src' } };
}
