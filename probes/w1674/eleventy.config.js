export default function (c) {
  for (const [name, glob] of Object.entries({
    one: "posts/{eats}/*.md",
    mid: "posts/x{a}y/*.md",
    mixed: "posts/{a}/{f,g}.md",
    star: "posts/{ea*}/*.md",
    after: "posts/{b,zz}/{eats}*.md",
    upper: "posts/{EATS}/*.md",
  })) c.addCollection(name, (a) => a.getFilteredByGlob(glob));
  c.addCollection("reads", (a) => {
    const list = a.getFilteredByGlob("posts/eats/*.md").map((p) => ({ name: p.fileSlug, posts: [p] }));
    list.want = [];
    list.started = [];
    list.reduce((acc, x, i) => (acc[i ? "want" : "started"].push(x), acc), list);
    list.total = 2;
    list.none = [];
    return list;
  });
}
