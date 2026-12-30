const s = { n: 0 };
module.exports = { origin: () => ({ s }), "deep.in": () => s };
