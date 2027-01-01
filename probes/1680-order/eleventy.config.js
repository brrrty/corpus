module.exports = (c) => {
  c.addFilter("a", (x) => x);
  c.addShortcode("early", () => "mine");
  c.addBundle("css");
  c.addShortcode("b", () => "b");
  c.addBundle("early");
  c.addBundle("late");
  c.addShortcode("late", () => "mine");
  c.addBundle("css");
};
