const see = require("../../see.js");
module.exports = class { data() { return { fromouter: "o", title: "outer" }; } render(d) { return `O ${see(d)}\nO ${see(d, "fromouter")}\n${d.content}`; } };
