p='crates/brrrty-node/src/worker/main.mjs'; s=open(p).read()
d=r'''function dbgPath(w, of) {
  const name = `${Array.isArray(of) ? `list(${of.length})` : "object"} ${Object.keys(of).slice(0, 8)}`;
  const holder = { __dbgTarget: w };
  globalThis.__dbgHolder = holder;
  const file = v8.writeHeapSnapshot(`${process.env.RUNNER_TEMP}/h-${process.pid}.heapsnapshot`);
  globalThis.__dbgHolder = undefined;
  holder.__dbgTarget = null;
  const h = JSON.parse(process.getBuiltinModule("fs").readFileSync(file, "utf8"));
  const m = h.snapshot.meta, nf = m.node_fields.length, ef = m.edge_fields.length;
  const types = m.node_types[0], etypes = m.edge_types[0];
  const N = h.nodes.length / nf, first = new Array(N + 1);
  let e = 0;
  for (let i = 0; i < N; i++) { first[i] = e; e += h.nodes[i * nf + m.node_fields.indexOf("edge_count")] * ef; }
  first[N] = e;
  const nodeName = (i) => `${types[h.nodes[i * nf]]}:${h.strings[h.nodes[i * nf + 1]].slice(0, 120)}`;
  const edgeName = (x) => { const t = etypes[h.edges[x]]; const n = h.edges[x + 1]; return `${t} ${t === "element" || t === "hidden" ? n : h.strings[n].slice(0, 100)}`; };
  let mark = -1, target = -1;
  for (let i = 0; i < N && target < 0; i++)
    for (let x = first[i]; x < first[i + 1]; x += ef)
      if (etypes[h.edges[x]] === "property" && h.strings[h.edges[x + 1]] === "__dbgTarget") { mark = i; target = h.edges[x + 2] / nf; }
  const from = new Map([[0, null]]);
  const q = [0];
  for (let k = 0; k < q.length && !from.has(target); k++) {
    const i = q[k];
    if (i === mark || nodeName(i).includes("(Stack roots)")) continue;
    for (let x = first[i]; x < first[i + 1]; x += ef) {
      const t = etypes[h.edges[x]];
      const to = h.edges[x + 2] / nf;
      if (t === "weak" || from.has(to) || edgeName(x).includes("weak_refs_keep_during_job")) continue;
      from.set(to, [i, x]);
      q.push(to);
    }
  }
  let out = `HELD ${name}; mark ${mark} target ${target} ${target >= 0 ? nodeName(target) : ""}\n`;
  for (let i = target; from.get(i); i = from.get(i)[0]) out += `  <- [${edgeName(from.get(i)[1])}] of ${nodeName(from.get(i)[0])}\n`;
  process.stderr.write(out);
}
let dbgDone = 0;
'''
a='  return held[0];\n}'
assert a in s
s=s.replace(a,"  for (const h of held) if (dbgDone < 8) { const w = h.ref.deref(); if (w !== undefined) { dbgDone++; try { dbgPath(w, h.of); } catch (x) { process.stderr.write('DBGERR ' + x.stack + '\\n'); } } }\n"+a,1)
s=s.replace('function stillHeld(given) {',d+'function stillHeld(given) {',1)
open(p,'w').write(s)
