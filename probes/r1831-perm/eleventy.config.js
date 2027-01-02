export default function (c) { c.addLiquidFilter("at", function (v) { return v + "=" + (typeof this.page) + this.page?.url; }); }
