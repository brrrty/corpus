module.exports = function () {
  const t = (...a) => { try { return this.highlight(...a); } catch (e) { return "threw"; } };
  return [t(undefined, "x"), t("js", undefined), t("js", 5), t("js", ""), t("", "x"), t(null, "x"), t("js", "a\nb", true), t("js", "a\nb", {}), t("JS", "let a"), t("js", new String("let a"))].join("\n---\n");
};
