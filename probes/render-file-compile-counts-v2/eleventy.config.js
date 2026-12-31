const { EleventyRenderPlugin } = require("@11ty/eleventy");
const kept = {};
let calls = 0;
module.exports = function (c) {
  c.addPlugin(EleventyRenderPlugin);
  c.addTemplateFormats("counted,keeps");
  c.addExtension("counted", { compile() { const call = ++calls; return async () => `call ${call}`; } });
  c.addExtension("keeps", {
    compile(text, file) {
      if (kept[file]) return async () => kept[file];
      return async () => { console.log("made"); return (kept[file] = text.toUpperCase()); };
    },
  });
  return { dir: { input: "src", output: "_site" } };
}
