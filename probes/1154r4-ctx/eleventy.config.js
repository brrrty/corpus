module.exports = (c) => {
  c.addShortcode("sc", function () { return typeof this.ctx + "/" + this.ctx?.environments?.title; });
  c.addPairedShortcode("psc", function () { return typeof this.ctx + "/" + this.ctx?.environments?.title; });
};
