module.exports = (c) => { c.addCollection("g", (a) => a.getFilteredByGlob(["posts/{a}/*.md", "posts/b.md", "posts/{b}/*.md"])); };
