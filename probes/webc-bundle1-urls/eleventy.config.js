// WebC's nested bundle 1.x alone, with 11ty's own HTML plugins: are empty tags kept?
module.exports = async (c) => {
  const { InputPathToUrlTransformPlugin, IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(require("@11ty/eleventy-plugin-webc"));
  c.addPlugin(InputPathToUrlTransformPlugin);
  c.addPlugin(IdAttributePlugin);
};
