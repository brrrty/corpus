import fs from "node:fs";
let n = 0;
export default function (c) {
  c.addCollection("globbed", (col) => {
    const r = col.getFilteredByGlob("src/pages/galleries/*.md");
    fs.appendFileSync("calls.log", `call ${++n}: ` + r.map((i) => i.inputPath.split("/").pop() + "@" + i.date.toISOString().slice(0, 10)).join(" ") + "\n");
    return r;
  });
  c.addCollection("sorted", (col) => col.getAllSorted().filter((i) => i.inputPath.includes("/galleries/")));
  return { dir: { input: "src", output: "_site" } };
}
