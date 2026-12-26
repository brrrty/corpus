module.exports = (c) => {
  let id = 0;
  c.addLiquidTag("tabs", () => ({ parse() { this.id = ++id; }, render() { return `<i id="tabs-${this.id}">`; } }));
};
