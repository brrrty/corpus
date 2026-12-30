module.exports = async (c) => {
  const three = (await import("@11ty/eleventy-plugin-bundle")).default;
  const webc = require("@11ty/eleventy-plugin-webc");
  const one = require("./node_modules/@11ty/eleventy-plugin-webc/node_modules/@11ty/eleventy-plugin-bundle");
  c.addPlugin(webc); c.addBundle("css", { toFileDirectory: "mine", hoist: false, transforms: [() => "t{}"] });
};
