module.exports = (c) => {
  c.addBundle("css");
  c.addShortcode("viajs", () => {
    const s = c.getShortcodes();
    return s.getBundle("css") + s.getBundleFileUrl("css", "b") + s.getBundle("css", "");
  });
  c.addShortcode("seen", () => c.getShortcodes().getBundle("css").replace(/\//g, "\\"));
};
