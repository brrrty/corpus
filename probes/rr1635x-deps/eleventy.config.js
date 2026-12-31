const { execSync } = require("child_process");
module.exports = () => {
  console.log(execSync("npm ls @11ty/nunjucks; node node_modules/@11ty/eleventy/cmd.cjs --config=inner.js --output=_site 2>&1", { encoding: "utf8" }));
  return { dir: { input: "empty" } };
};
