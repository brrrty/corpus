module.exports = (c) => {
  c.addFilter('f', function(){ return [this.ctx && this.ctx.page===this.page, this.ctx && this.ctx.title].join(); }); c.addShortcode('s', function(){ return [this.ctx && this.ctx.page===this.page].join(); });
  return { dir: { input: "src" } };
};
