// Whether sharp gives the same bytes each time it encodes one animated GIF: alone, and beside other
// encodes. As eleventy-img calls it. No Brrrty here. The picture is fetched in the runner only.
import crypto from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";
const from = "https://raw.githubusercontent.com/ashfurrow/blog/e859c1402691fdceecbbffb670e8c0c9c736bedb/src/blog/2015-07-12-protocols-and-swift-follow-up/";
const get = async (name) => Buffer.from(await (await fetch(from + name)).arrayBuffer());
export default async function () {
  const all = { picard: await get("picard.gif"), captain: await get("best_captain.gif") };
  let n = 0;
  const encode = async (input) => {
    const to = `out-${n++}.gif`;
    await sharp(input, { failOnError: false, animated: true }).clone().keepIccProfile().toFile(to);
    const b = fs.readFileSync(to);
    fs.rmSync(to);
    return `${b.length} ${crypto.createHash("sha256").update(b).digest("hex").slice(0, 12)}`;
  };
  const count = (l) => JSON.stringify(l.reduce((o, x) => ({ ...o, [x]: (o[x] ?? 0) + 1 }), {}));
  for (const [name, input] of Object.entries(all)) {
    const alone = [];
    for (let i = 0; i < 12; i++) alone.push(await encode(input));
    console.log(`${name} one at a time: ${count(alone)}`);
    for (const beside of [4, 10]) {
      const got = [];
      for (let i = 0; i < 40; i += beside) got.push(...(await Promise.all(Array.from({ length: beside }, () => encode(input)))));
      console.log(`${name} ${beside} at once: ${count(got)}`);
    }
  }
  return { dir: { input: "src" } };
}
