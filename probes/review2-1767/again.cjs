// How often 11ty itself gives the same page another number of classes.
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const T = process.env.RUNNER_TEMP, deps = path.join(T, "deps");
const fence = (l, c) => "```" + l + "\n" + c + "\n```\n";
const B = "````markdown\n" + fence("js", "let a = 1;") + "````\n";
const cfg = `const highlight = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => { c.addPlugin(highlight); c.setLibrary("md", require("markdown-it")({ html: true })); return { dir: { input: "src" } }; };`;
const sites = { "seq-56": [B, B, fence("bash", "a b"), fence("js-extras", "a b"), B], "seq-1": [fence("tsx", "a b"), B, fence("jsdoc", "a b"), B, B], issue: [B, fence("yaml", "a: 1"), B] };
for (const [name, pages] of Object.entries(sites)) {
  const dir = path.join(T, "again", name); fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  pages.forEach((p, i) => fs.writeFileSync(path.join(dir, "src", "abcde"[i] + ".md"), p));
  fs.writeFileSync(path.join(dir, ".eleventy.js"), cfg); fs.writeFileSync(path.join(dir, "brrrty.config.rhai"), 'config.set_js_config("node");\n');
  fs.copyFileSync(path.join(deps, "package.json"), path.join(dir, "package.json")); spawnSync("cp", ["-al", path.join(deps, "node_modules"), dir]);
  const seen = {};
  for (const who of ["11ty", "pr"]) for (let n = 0; n < 20; n++) {
    fs.rmSync(path.join(dir, "_site"), { recursive: true, force: true });
    if (who === "11ty") spawnSync("node", ["node_modules/@11ty/eleventy/cmd.cjs"], { cwd: dir }); else spawnSync(path.join(T, "bin-pr/brrrty"), ["build"], { cwd: dir });
    const key = who + " " + pages.map((_, i) => { try { return fs.readFileSync(path.join(dir, "_site", "abcde"[i], "index.html"), "utf8").match(/code-block([^"]*)"/)?.[1].split("language-js").length - 1 || "-"; } catch { return "refused"; } }).join(" ");
    seen[key] = (seen[key] ?? 0) + 1;
  }
  console.log("AGAIN " + name + " " + JSON.stringify(seen));
}
