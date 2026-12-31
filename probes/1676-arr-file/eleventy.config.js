module.exports = (c) => { c.addBundle("arr", { transforms: [(code) => new Uint8Array(Buffer.from(code))] }); };
