// WebC's nested bundle 1.x, then bundle 3, with 11ty's own HTML plugins and hoisting.
module.exports = async (c) => {
  const { InputPathToUrlTransformPlugin } = await import("@11ty/eleventy");
  c.addPlugin(InputPathToUrlTransformPlugin);
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
  c.addPlugin((await import("@11ty/eleventy-plugin-bundle")).default, { hoistDuplicateBundlesFor: ["css"] });
};
