const nums = require("./src/_data/nums.js");
module.exports = (c) => { c.addTransform("t", (s) => s + nums.list.join()); };
