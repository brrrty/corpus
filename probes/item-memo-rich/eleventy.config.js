let memo;
let siblings;
const byTitle = new Map();
module.exports = function (c) {
  c.addCollection("posts", (col) => {
    memo = col.getFilteredByGlob("src/p/*.md");
    siblings = [...memo];
    memo.forEach((p, i) => {
      p.data.nextPost = memo[i + 1];
      p.data.n = i;
      p.data.siblings = siblings;
      p.data.info = { place: [i, memo[0]] };
      byTitle.set(p.data.title, p);
    });
    return memo;
  });
  c.addCollection("later", (col) => {
    siblings.reverse();
    return col.getFilteredByGlob("src/p/*.md").map((p) => `${p.data.siblings[0].data.title}${p.data.nextPost ? memo.indexOf(p.data.nextPost) : "-"}`);
  });
  c.addFilter("known", (p) => (memo ? memo.indexOf(p) : "none"));
  c.addFilter("kept", (p) => (memo ? memo[p.data.n] === p && memo[p.data.n].data === p.data && byTitle.get(p.data.title) === p : "none"));
  c.addFilter("mine", (title) => byTitle.get(title));
  c.addFilter("nexts", (list) => list.map((p) => memo[memo.indexOf(p) + 1]).filter(Boolean));
  c.addFilter("late", (i) => memo[i].data.count);
  c.addFilter("sibs", (p) => p.data.siblings.map((s) => memo.indexOf(s)).join(""));
  c.addShortcode("where", function () { return memo.findIndex((p) => p.url === this.page.url); });
  return { dir: { input: "src" } };
};
