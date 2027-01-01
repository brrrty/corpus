module.exports = (c) => { c.addFilter("mine", (v, w) => String(v) + typeof w); c.addShortcode("sc", (v) => "sc" + v); };
