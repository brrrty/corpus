module.exports = function (c) {
  const l = ["x"]; c.addTemplate("v.njk", "{{ l | join }}", { l, permalink: "/v/" });
  c.on("eleventy.contentMap", () => { l.push("new"); });
  return { dir: { input: "src" } };
};
