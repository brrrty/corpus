const NAMES = ["getBundle", "inputPathToUrl", "renderTransforms", "serverlessUrl", "slug", "slugify", "getCollectionItemIndex"];
class A {
  data() { return { permalink: "o.txt" }; }
  render(data) {
    return Object.keys(this).join(" ") + "\n" +
      NAMES.map((k) => k + ":" + typeof this[k]).join(" ") + "\nearly " + data.early +
      "\nserverless " + (this.serverlessUrl ? this.serverlessUrl("/a/:id/", { id: "x y" }) : "none") + "\n";
  }
}
module.exports = A;
