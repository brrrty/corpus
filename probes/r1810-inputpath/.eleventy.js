module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: function (input, p) { return () => input.trim().replace("one", p.split("/").pop().replace(".", "-")); } });
  
  return { dir: { input: "src" } };
};
