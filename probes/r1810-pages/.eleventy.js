module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: (input) => (data) => input.replace(/\[(\w+)\]/g, (m, k) => String(data[k])).trim() });
  
  return { dir: { input: "src" } };
};
