const { EleventyRenderPlugin } = require(require("path").dirname(process.argv[1]));
module.exports = (c) => { c.addPlugin(EleventyRenderPlugin); };
