const memo = {}; const ap = { one: "f/2", two: "f/4", three: "f/2" };
export default (slug) => {
  if (slug in memo) return memo[slug];
  const f = { content: "x\n", data: { title: slug, date: new Date("2023-01-0" + slug.length), tags: ["a", "b"], settings: { aperture: { computed: ap[slug].slice(2), readable: ap[slug], slug: ap[slug].replace("/", "") }, iso: { readable: 100, computed: 100 } } }, isEmpty: false, excerpt: "" };
  const hide = (k, v) => Reflect.defineProperty(f, k, { enumerable: false, configurable: true, writable: true, value: v });
  hide("orig", Buffer.from("x".repeat(3000))); hide("language", "yaml"); hide("matter", "title"); hide("stringify", () => "s");
  f.platforms = { flickr: { faves: 3 }, mastodon: [{ faves: 1, reblogs: 2 }] }; f.interestingness = 4;
  return (memo[slug] = f);
};
