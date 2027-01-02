export default function (c) {
  c.addLiquidShortcode("here", function () { return "s=" + this.page?.url + (this.eleventy ? "e" : "-"); });
  c.addPairedLiquidShortcode("wrap", function (b) { return "<w " + this.page?.url + ">" + b + "</w>"; });
  c.addLiquidFilter("at", function (v) { return v + "f=" + this.page?.url + (this.eleventy ? "e" : "-"); });
  c.addLiquidTag("node", () => ({ render: () => "" }));
}
