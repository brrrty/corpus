const see = require("../see.js");
module.exports = class { data() { return { title: "own", permalink: "/single/", eleventyComputed: { title: (d) => "S", x: (d) => see(d) } }; } render(d) { return see(d) + "\n" + d.x; } };
