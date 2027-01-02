module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: (input) => input.startsWith("/") ? undefined : (d) => input + d.it });
  
  return { dir: { input: "src" } };
};
