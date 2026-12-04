// Appended to src/Eleventy.js of an 11ty checkout, on Actions only. Wraps
// Eleventy#executeBuild so each full build of an input folder appends one JSON
// line to $RECORD_DIR/<pid>.jsonl: {kept: {...}} or {dropped: reason}.
// A kept build has the input files, the options, and the output (path ->
// content) or the build's error. Nothing is read from outside the folders the
// build itself used.
import __fs from "node:fs";
import __path from "node:path";

const __RECORD_DIR = process.env.RECORD_DIR;
const __ROOT = process.env.UPSTREAM_ROOT;
const __MAX_FILES = 400;
const __MAX_BYTES = 2 * 1024 * 1024;

function __emit(o) {
	if (__RECORD_DIR) __fs.appendFileSync(__path.join(__RECORD_DIR, `${process.pid}.jsonl`), JSON.stringify(o) + "\n");
}

function __plain(v, seen = new Set(), depth = 0) {
	if (depth > 20) return "too-deep";
	const t = typeof v;
	if (v === null || v === undefined || t === "string" || t === "boolean") return null;
	if (t === "number") return Number.isFinite(v) ? null : "non-finite-number";
	if (t === "function") return "function";
	if (t !== "object") return t;
	if (seen.has(v)) return "cycle";
	const proto = Object.getPrototypeOf(v);
	if (Array.isArray(v)) {
		seen.add(v);
		for (const x of v) { const r = __plain(x, seen, depth + 1); if (r) return r; }
		seen.delete(v);
		return null;
	}
	if (proto !== Object.prototype && proto !== null) return "class-instance";
	seen.add(v);
	for (const k of Object.keys(v)) { const r = __plain(v[k], seen, depth + 1); if (r) return r; }
	seen.delete(v);
	return null;
}

// dir -> {rel: text}, or a reason string.
function __walk(dir) {
	const files = {};
	let bytes = 0;
	const go = (d) => {
		for (const e of __fs.readdirSync(d, { withFileTypes: true })) {
			if (e.name === "node_modules" || e.name === ".git") continue;
			const p = __path.join(d, e.name);
			if (e.isDirectory()) { const r = go(p); if (r) return r; continue; }
			if (!e.isFile()) return "special-file";
			const buf = __fs.readFileSync(p);
			bytes += buf.length;
			if (bytes > __MAX_BYTES) return "too-large";
			let text;
			try { text = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch { return "binary-file"; }
			files[__path.relative(dir, p).split(__path.sep).join("/")] = text;
			if (Object.keys(files).length > __MAX_FILES) return "too-many-files";
		}
		return null;
	};
	const r = go(dir);
	return r ? r : files;
}

function __where() {
	for (const line of String(new Error().stack).split("\n")) {
		const m = line.match(/(test\/[^\s:()]*\.js):(\d+)/);
		if (m) return `${m[1]}:${m[2]}`;
	}
	return null;
}

const __orig = Eleventy.prototype.executeBuild;
Eleventy.prototype.executeBuild = async function (to = "fs", ...rest) {
	const where = __where();
	const drop = (reason) => __emit({ dropped: reason, where });
	let rec = null;
	try {
		const o = this.options || {};
		if (this.eleventyConfig) rec = "config-instance";
		else if (typeof this.rawInput !== "string") rec = "no-input";
		else if (__path.extname(this.rawInput) !== "" && !__fs.existsSync(this.rawInput)) rec = "no-input";
		else if (!__fs.statSync(this.rawInput).isDirectory()) rec = "single-file-input";
		else if (o.runMode && o.runMode !== "build") rec = "run-mode";
		else if (o.dryRun) rec = "dry-run";
		else if (to === "ndjson") rec = "ndjson";
		else if (typeof o.config === "function") rec = "config-function";
		else rec = __plain(o);
		if (!rec) {
			const input = __path.resolve(this.rawInput);
			const files = __walk(input);
			if (typeof files === "string") rec = files;
			else {
				rec = { input: __path.relative(__ROOT, input), files, options: JSON.parse(JSON.stringify(o)), mode: to, output_dir: this.rawOutput || null };
				if (o.configPath) {
					const cp = __path.resolve(String(o.configPath));
					rec.config_path = __path.relative(__ROOT, cp);
					rec.config_text = __fs.existsSync(cp) ? __fs.readFileSync(cp, "utf8") : null;
				}
			}
		}
	} catch (e) { rec = `shim-error: ${e && e.message}`; }
	const started = Date.now() - 1000;
	if (typeof rec === "string") { drop(rec); return __orig.call(this, to, ...rest); }
	let result;
	try {
		result = await __orig.call(this, to, ...rest);
	} catch (e) {
		try { __emit({ kept: { ...rec, error: { name: String(e && e.name), message: String(e && e.message) } }, where }); } catch {}
		throw e;
	}
	try {
		let out = {};
		if (to === "json") {
			for (const r of result || []) if (r && typeof r.outputPath === "string" && typeof r.content === "string") out[r.outputPath] = r.content;
		} else {
			const od = __path.resolve(this.directories.output);
			const walk = (d) => {
				for (const e of __fs.readdirSync(d, { withFileTypes: true })) {
					const p = __path.join(d, e.name);
					if (e.isDirectory()) walk(p);
					else if (e.isFile() && __fs.statSync(p).mtimeMs >= started) {
						try { out[__path.relative(od, p).split(__path.sep).join("/")] = new TextDecoder("utf-8", { fatal: true }).decode(__fs.readFileSync(p)); } catch { out[__path.relative(od, p).split(__path.sep).join("/")] = null; }
					}
				}
			};
			if (__fs.existsSync(od)) walk(od);
			rec.output_dir = __path.relative(__ROOT, od);
		}
		__emit({ kept: { ...rec, output: out }, where });
	} catch (e) { drop(`shim-error: ${e && e.message}`); }
	return result;
};
