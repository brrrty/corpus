const kept = Promise.resolve(7);
module.exports = { f: async (n) => "x" + n, p: () => kept, late: () => new Promise((r) => setTimeout(() => r(1), 10)), g: (x) => typeof x, o: () => ({ a: 1 }) };
