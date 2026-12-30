const s = require("../shared.js"); module.exports = { data: { permalink: "/a/", layout: "l.njk", l: s.l }, render: (d) => d.l.join() };
