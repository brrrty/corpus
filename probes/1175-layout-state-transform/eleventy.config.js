// A transform that reads what every page's layout adds to.
const seen = [];
export default function (c) {
  c.addFilter("see", (v) => { seen.push(v); return ""; });
  c.addTransform("count", (content) => content + seen.length);
  return { dir: { input: "src" } };
}
