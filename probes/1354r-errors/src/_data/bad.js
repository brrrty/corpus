class Odd extends Error { constructor(m) { super(m); this.name = "Odd"; this.code = 7; } }
module.exports = { err: new Error("a <b> & c"), odd: new Odd("odd"), list: [new Error("one"), "two"], own: Object.assign(new Error("m"), { toString() { return "mine"; } }) };
