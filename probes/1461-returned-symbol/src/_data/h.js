const o = { a: 1 };
module.exports = { o, hide: (v) => ((o[Symbol.for("s")] = v), ""), get: () => o };
