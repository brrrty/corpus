module.exports = class { render() { return this.early(1).map((p) => p.t + ',').join(''); } };
