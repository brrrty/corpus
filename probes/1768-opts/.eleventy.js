module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addTemplateFormats("y,z,w,v,u,t");
  c.addExtension(["x", "y"], { key: "11ty.js", outputFileExtension: "txt" });
  c.addExtension("z", { key: "11ty.cjs", useLayouts: false });
  c.addExtension("w", { key: "11ty.mjs", compileOptions: { permalink: "raw", cache: false } });
  c.addExtension("v", { key: "11ty.js", getData: false, init: function () { this.q = 1; } });
  c.addExtension("u", { key: "11ty.js", useJavaScriptImport: true });
  for (const e of "xyzwvu") c.addTemplate("f" + e + "." + e, "---\nk: 1\n---\n{{ title }}" + e, { title: "T{{ title }}", layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
