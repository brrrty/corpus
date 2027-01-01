module.exports = function (c) {
  const { Liquid } = require("liquidjs");
  c.setLibrary("liquid", new Liquid({ extname: ".liquid", root: ["_includes", "."], strictFilters: true }));
};
