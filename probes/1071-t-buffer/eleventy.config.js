module.exports = (c) => {
  c.addBundle("css", { transforms: [async (code) => Buffer.from(code.replace("a", "é"))] });
  c.addBundle("two", { transforms: [(code) => Buffer.from(code), (code) => `${Buffer.isBuffer(code)}:${code}`] });
  c.addBundle("arr", { transforms: [(code) => new Uint8Array(Buffer.from(code))] });
};
