import nums from "./src/_data/nums.js";
export default function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  
  return { dir: { input: "src" } };
};
