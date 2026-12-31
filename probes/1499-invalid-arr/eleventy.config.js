module.exports = (c) => { c.addBundle("css", { transforms: [() => new Uint8Array([97, 255, 98])] }); };
