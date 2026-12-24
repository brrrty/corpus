// One language per process: Prism keeps what earlier blocks loaded.
const plugin = require("@11ty/eleventy-plugin-syntaxhighlight");
let md;
const stub = new Proxy({}, { get: (_, k) => (k === "addMarkdownHighlighter" ? (f) => { md = f; } : () => {}) });
(plugin.configFunction || plugin)(stub, {});
const [langs, code] = JSON.parse(process.argv[2]);
const out = langs.map((l) => { try { return md(code, l); } catch (e) { return "THROWS " + e.message; } });
process.stdout.write(JSON.stringify(out));
