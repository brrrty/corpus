// Original sites for brrrty/brrrty#1767: 11ty against Brrrty, page by page.
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const T = process.env.RUNNER_TEMP, shard = +process.env.SHARD, of = +process.env.SHARDS, deps = path.join(T, "deps");
const fence = (l, c) => "```" + l + "\n" + c + "\n```\n";
const block = "````markdown\n" + fence("js", "let a = 1;") + "````\n";
const fm = "````markdown\n---\na: 1\n---\n" + fence("js", "let a = 1;") + "````\n";
const config = (extra = "") => `const markdownIt = require("markdown-it");
const Prism = require("prismjs");
const load = require("prismjs/components/index.js");
const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(highlight);
  const md = markdownIt({ html: true });
  c.setLibrary("md", md);
  c.addFilter("md", (s) => md.render(s));
  ${extra}
  return { dir: { input: "src" } };
};`;
const sites = [];
const add = (name, files, extra) => sites.push({ name, files, extra });
const { languages } = require(path.join(deps, "node_modules/prismjs/components.json"));
if (process.env.SWEEP === "1") {
  for (const l of Object.keys(languages)) if (l !== "meta") add("lang-" + l, { "a.md": block, "b.md": fence(l, "a b"), "c.md": block });
  let seed = 1767;
  const rnd = (n) => ((seed = (seed * 1103515245 + 12345) % 2147483648) >> 8) % n;
  const pool = ["regex", "yaml", "java", "php", "jsdoc", "javadoc", "js-extras", "tap", "tsx", "jsx", "js-templates", "css-extras", "pug", "bash", "phpdoc", "md", "json"];
  for (let i = 0; i < 120; i++) {
    const files = {};
    for (let p = 0; p < 5; p++) files["abcde"[p] + ".md"] = p === 4 || rnd(3) === 0 ? block : fence(pool[rnd(pool.length)], "a b");
    add("seq-" + i, files, rnd(4) === 0 ? `load(["${pool[rnd(pool.length - 2)]}"]);` : "");
  }
}
const front = (k, v) => `---\n${k}: ${v}\n---\n`;
const capture = "{% capture c %}\n" + fm + "{% endcapture %}{{ c | md }}\n";
add("x-issue", { "a.md": block, "b.md": fence("yaml", "a: 1"), "c.md": block });
// A page that is refused for something else, and loads a language.
add("x-refused-front", { "a.md": block, "b.md": capture + "\n" + fence("regex", "a+"), "c.md": block, "z.md": fence("yaml", "a: 1") });
add("x-refused-front-yaml", { "a.md": block, "b.md": capture + "\n" + fence("yaml", "a: 1"), "c.md": block });
add("x-refused-reader", { "a.md": block, "b.md": "{{ 1 | rnd }}\n" + fence("regex", "a+"), "c.md": block }, `c.addFilter("rnd", function () { return Object.keys(this.ctx ?? {}).length; });`);
add("x-permalink-false", { "a.md": block, "b.md": front("permalink", "false") + fence("regex", "a+"), "c.md": block });
add("x-tag-njk", { "a.md": block, "b.njk": '{% highlight "regex" %}\na+\n{% endhighlight %}', "c.md": block });
add("x-tag-liquid", { "a.md": block, "b.liquid": "{% highlight jsdoc %}\n/** @a */\n{% endhighlight %}", "c.md": block });
add("x-layout-loads", { "a.md": front("layout", "l.liquid") + block, "b.md": front("layout", "l.liquid") + "x\n", "c.md": block, "_includes/l.liquid": "{% highlight regex %}\na+\n{% endhighlight %}{{ content }}" });
add("x-computed", { "a.md": block, "b.md": front("eleventyComputed", '\n  t: "{{ \'x\' | ld }}"') + "{{ t }}\n", "c.md": block }, `c.addFilter("ld", (x) => { if (!Prism.languages.regex) load(["regex"]); return x; });`);
add("x-docs", { "a.md": fence("html", "<p>a</p>") + fence("css", "a{b:c}") + fence("js", "let a") + fence("bash", "ls"), "b.md": fence("json", "{}") + fence("yaml", "a: 1") + fence("diff-js", "+a") + fence("njk", "{{ a }}"), "c.md": fence("markdown", "# a") + fence("ts", "let a") });
add("x-docs-block-first", { "a.md": block + fence("html", "<p>") + fence("tsx", "let a"), "b.md": fence("njk", "{{ a }}") + fence("php", "a") + block, "c.md": fence("yaml", "a: 1") });
add("x-include", { "a.md": block, "b.md": '{% include "i.md" %}', "c.md": block, "_includes/i.md": fence("regex", "a+") });
const only = process.env.SWEEP === "1" ? sites : sites.filter((s) => s.name.startsWith("x-"));
const out = [], count = {};
only.forEach((s, n) => {
  if (n % of !== shard) return;
  const dir = path.join(T, "work", s.name);
  for (const [f, t] of Object.entries(s.files)) { const p = path.join(dir, "src", f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); }
  fs.writeFileSync(path.join(dir, ".eleventy.js"), config(s.extra));
  fs.writeFileSync(path.join(dir, "brrrty.config.rhai"), 'config.set_js_config("node");\n');
  fs.copyFileSync(path.join(deps, "package.json"), path.join(dir, "package.json"));
  spawnSync("cp", ["-al", path.join(deps, "node_modules"), dir]);
  const run = (cmd, args, to) => {
    fs.rmSync(path.join(dir, "_site"), { recursive: true, force: true });
    const r = spawnSync(cmd, args, { cwd: dir, encoding: "utf8", timeout: 60000 });
    const pages = {};
    for (const f of Object.keys(s.files)) { if (f.startsWith("_")) continue; try { pages[f] = fs.readFileSync(path.join(dir, "_site", f.split(".")[0], "index.html"), "utf8"); } catch {} }
    return { code: r.status, pages, log: (r.stdout + r.stderr).slice(0, 1800) };
  };
  const cmdFile = ["cmd.cjs", "cmd.js"].map((f) => path.join(dir, "node_modules/@11ty/eleventy", f)).find((f) => fs.existsSync(f));
  const real = run("node", [cmdFile]);
  const times = (h) => [...(h ?? "").matchAll(/token code-block([^"]*)"/g)].map((m) => m[1].split("language-js").length - 1).join("+");
  for (const [b, args] of [["main", []], ["pr", []], ["pr", ["--no-order-check"]]]) {
    const ours = run(path.join(T, "bin-" + b, "brrrty"), ["build", ...args]);
    const res = Object.keys(real.pages).map((f) => f + (ours.pages[f] === undefined ? ":refused" : ours.pages[f] === real.pages[f] ? ":same" : ":WRONG") + (times(real.pages[f]) ? "(11ty " + times(real.pages[f]) + (ours.pages[f] === undefined ? "" : ", ours " + times(ours.pages[f])) + ")" : ""));
    const wrong = res.some((r) => r.includes("WRONG")), refused = res.filter((r) => r.includes(":refused"));
    const needless = refused.length > 0 && refused.every((r) => !/11ty [\d+]*[2-9]/.test(r));
    const k = wrong ? (ours.code ? "WRONG beside an error" : "WRONG silently") : needless ? "refused, 11ty once" : refused.length ? "refused" : "same";
    const key = b + args.join("") + ": " + k; count[key] = (count[key] ?? 0) + 1;
    out.push(`RESULT ${s.name} ${b}${args.join("")} [${k}] exit=${ours.code} 11ty=${real.code} ${res.join(" ")}`);
    if (s.name.startsWith("x-") && ours.code && b === "pr" && !args.length) out.push("LOG " + s.name + " " + ours.log.replace(/\s+/g, " "));
  }
  if (real.code) out.push("LOG11TY " + s.name + " " + real.log.replace(/\s+/g, " ").slice(0, 400));
  fs.rmSync(dir, { recursive: true, force: true });
});
console.log(out.join("\n")); console.log("COUNT " + JSON.stringify(count));
