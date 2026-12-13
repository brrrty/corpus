export default function (c) {
  c.addCollection("globbed", (col) => col.getFilteredByGlob("src/g/*.md"));
  c.addCollection("sorted", (col) => col.getAllSorted().filter((i) => i.inputPath.includes("/g/")));
  return { dir: { input: "src", output: "_site" } };
}
