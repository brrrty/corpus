const see = require("../../see.js");
module.exports = class { data() { return { layout: "outer.11ty.js", title: "inner", frominner: "i" }; } render(d) { return `I ${see(d)}\nI ${see(d, "frominner")}\n${d.content}`; } };
