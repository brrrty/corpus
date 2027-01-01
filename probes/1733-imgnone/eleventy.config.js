import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
export default function (c) {
  c.addPassthroughCopy("admin0");
  c.addPassthroughCopy("admin1");
  c.addPassthroughCopy("admin2");
  c.addPassthroughCopy("admin3");
  c.addPlugin(eleventyImageTransformPlugin);
}
