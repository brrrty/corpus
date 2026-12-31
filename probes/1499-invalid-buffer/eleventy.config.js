module.exports = (c) => { c.addBundle("css", { transforms: [() => Buffer.from([97, 255, 98])] }); };
