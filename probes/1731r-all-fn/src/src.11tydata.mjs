import fs from "node:fs/promises";
export default async () => { await fs.readFile("package.json").catch(()=>{}); return { k: 1 }; };
