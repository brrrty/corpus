module.exports = (c) => { c.addBundle("css"); c.addBundle("js", { delayed: true });
  c.addCollection("one", (a) => a.getFilteredByGlob("a.njk")); };
