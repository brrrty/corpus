const embedYouTube = require("eleventy-plugin-youtube-embed");
const embedInstagram = require("eleventy-plugin-embed-instagram");
const embedSpotify = require("eleventy-plugin-embed-spotify");
module.exports = (c) => {
  c.addBundle("css", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "style" });
  c.addBundle("js", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "script" });
  c.addPlugin(embedYouTube, { lite: true });
  c.addPlugin(embedInstagram);
  c.addPlugin(embedSpotify, { height: "152" });
  return { dir: { input: ".", output: "_site" } };
};
