import TemplateContent from "../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js";
import Template from "../../tool/node_modules/@11ty/eleventy/src/Template.js";
export default (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
