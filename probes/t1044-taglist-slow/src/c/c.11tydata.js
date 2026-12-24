for (const m of ["http","https","zlib","crypto","readline","inspector"]) require(m);
const end = Date.now() + 30; while (Date.now() < end);
module.exports = async () => { await new Promise((r) => setTimeout(r, 30)); return { c: 1 }; };
