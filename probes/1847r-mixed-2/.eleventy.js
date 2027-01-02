module.exports = function (c) {
  c.addTemplate("z/Zed.md", "---\ntags: post\n---\nz");
  c.addTemplate("posts/b.njk", "b", { tags: ["post"] });
  c.addTemplate("posts/B.md", "B", { tags: ["post"], permalink: "/upper-b/" });
  c.addTemplate("posts/a.liquid", "a", { tags: ["post"] });
  c.addTemplate("posts-x/a.html", "ax", { tags: ["post"] });
  c.addTemplate("_u.md", "u", { tags: ["post"] });
  c.addTemplate("old.md", "old", { tags: ["post"], date: "2020-01-01" });
  c.addTemplate("2021-02-03-named.md", "named", { tags: ["post"] });
  return { dir: { input: "src" } };
};
