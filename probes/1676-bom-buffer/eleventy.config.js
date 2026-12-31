module.exports = (c) => { c.addBundle("css", { transforms: [(code) => Buffer.from("\ufeff" + code)] }); };
