module.exports = (c) => { c.addBundle("css"); c.addBundle("js", { delayed: true, toFileDirectory: "b" });
  c.addTransform("1", (h) => h.replace(/css:default/g, "css:two") + h.length); c.addTransform("z", (h) => h + "|" + h.length); };
