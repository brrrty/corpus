export default async () => { await (await import("node:fs/promises")).readFile(new URL(import.meta.url)); return { k: 1 }; };
