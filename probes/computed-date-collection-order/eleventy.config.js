export default function (c) {
  c.addCollection("globbed", (col) => col.getFilteredByGlob("src/pages/galleries/*.md"));
  c.addCollection("sorted", (col) => col.getAllSorted().filter((i) => i.inputPath.includes("/pages/galleries/")));
  return { dir: { input: "src", output: "_site" } };
}
