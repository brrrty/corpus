module.exports = (c) => { c.addBundle("css"); c.addBundle("js", { delayed: true });
  c.addFilter("up", (s) => String(s).toUpperCase()); c.addPairedShortcode("wrap", (s) => "[" + s.length + s + "]"); };
