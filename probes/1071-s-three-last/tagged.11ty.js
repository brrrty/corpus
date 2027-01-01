module.exports = class { data() { return { layout: "l.njk", tags: "t", permalink: "/tagged/" }; } get bundle() { return { css: "t{}" }; } render() { return "<p>t</p>"; } };
