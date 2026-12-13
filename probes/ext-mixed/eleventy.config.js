import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import xmlFiltersPlugin from "eleventy-xml-plugin";
import postGraph from "@rknightuk/eleventy-plugin-post-graph";
import ejsPlugin from "@11ty/eleventy-plugin-ejs";
export default function (eleventyConfig) {
  eleventyConfig.addPlugin(xmlFiltersPlugin);
  const md = markdownIt({ html: true }).use(markdownItAnchor, { permalink: markdownItAnchor.permalink.headerLink() });
  eleventyConfig.addPlugin(postGraph, { sort: "desc" });
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addPlugin(ejsPlugin);
  return { dir: { input: "src", output: "_site", layouts: "_layouts" } };
}
