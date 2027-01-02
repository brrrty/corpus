export default function (c) {
  c.addGlobalData("conf", { owner: { name: "Own" }, tools: ["t"] });
  c.addGlobalData("confFn", () => ({ owner: { name: "Own" } }));
  const posts = (api) => api.getFilteredByTag("posts");
  c.addCollection("rows", (api) => posts(api).map((p) => ({ title: p.data.title, author: p.data.author, ann: p.data.people.ann, who: p.data.who, post: p })));
  c.addCollection("recent", (api) => posts(api).slice().reverse());
  c.addCollection("datas", (api) => posts(api).map((p) => p.data));
  c.addFilter("latest", (l) => l.slice(0, 2));
  c.addFilter("authors", (l) => l.map((p) => ({ title: p.data.title, author: p.data.author, ann: p.data.people.ann })));
  c.addFilter("copies", (l) => l.map((p) => ({ ...p })));
  return { dir: { input: "src" } };
}
