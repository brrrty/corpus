const s = require("../../shared.js"); module.exports = { data: { l: s.l }, render: (d) => d.content + d.l.join() };
