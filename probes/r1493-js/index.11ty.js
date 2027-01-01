module.exports = { render() { return this.getBundle("css") + "," + this.getBundleFileUrl("css", "b") + "," + this.getBundle("css", ""); } };
