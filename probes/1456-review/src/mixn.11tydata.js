const see = require("../see.js");
module.exports = { eleventyComputed: {
  b: (d) => `B ${d.a} ${see(d, "a")}`,
  d: (d) => `D ${d.c} ${see(d, "b")} ${see(d, "c")} ${see(d, "d")}`,
} };
