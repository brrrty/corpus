module.exports = (c) => {
  const atConfig = [...c.ignores];
  c.addTemplateFormats("foo");
  c.addExtension("foo", { compile() { const o = JSON.stringify([atConfig, [...this.config.ignores]]); return () => o; } });
  return { dir: { input: "src" } };
};
