'use strict'
// jest setupFiles entry for liquidjs: records Liquid render calls.
const { plain, clone, emit, drop, errOf } = require('./common.js')
const root = process.env.UPSTREAM_ROOT
const { Liquid } = require(root + '/src/liquid')

const sources = new WeakMap() // parsed template array -> source
const P = Liquid.prototype
const where = () => {
  const s = (typeof expect !== 'undefined' && expect.getState()) || {}
  return { file: s.testPath ? s.testPath.replace(root + '/', '') : null, test: s.currentTestName || null }
}

function reads (self) {
  // Capture templates the engine loads through its fs option, name -> source.
  if (self.__reads) return self.__reads
  self.__reads = {}
  const fs = self.options && self.options.fs
  if (fs && typeof fs.readFile === 'function') {
    const rf = fs.readFile.bind(fs)
    fs.readFile = async (f) => { const c = await rf(f); self.__reads[f] = c; return c }
  }
  if (fs && typeof fs.readFileSync === 'function') {
    const rs = fs.readFileSync.bind(fs)
    fs.readFileSync = (f) => { const c = rs(f); self.__reads[f] = c; return c }
  }
  return self.__reads
}

let defaults
function options (self) {
  // Only what differs from a default engine; normalised defaults include functions.
  defaults = defaults || new Liquid().options
  const o = {}
  for (const [k, v] of Object.entries(self.options || {})) {
    if (k === 'fs' || k === 'root' || k === 'partials' || k === 'layouts') continue
    const d = defaults[k]
    if (typeof v === 'function' && typeof d === 'function' && String(v) === String(d)) continue
    if (v === d) continue
    if (typeof v === 'object' && typeof d === 'object' && v && d && JSON.stringify(v) === JSON.stringify(d)) continue
    o[k] = v
  }
  return o
}

function record (self, kind, source, scope, loaded0, res) {
  const w = where()
  if (isCustom(self)) return drop('custom-registration', w)
  if (source === undefined) return drop('no-source', w)
  const ctx = scope && scope.constructor && scope.constructor.name === 'Context' ? scope.getAll && scope.getAll() : scope
  const opts = options(self)
  let r = plain(ctx) || plain(opts)
  if (r) return drop(r, w)
  const tpl = self.options && self.options.templates
  if (tpl && (r = plain(tpl))) return drop('templates-' + r, w)
  const loaded = Object.assign({}, loaded0)
  emit({ kept: Object.assign({
    kind, source, context: clone(ctx === undefined ? {} : ctx), options: clone(opts),
    templates: Object.assign({}, tpl && clone(tpl), clone(loaded)), root: self.options && self.options.root
  }, res), where: w })
}

let baseline
function isCustom (self) {
  // Custom when its filters or tags differ from a fresh engine's.
  baseline = baseline || new Liquid()
  for (const table of ['filters', 'tags']) {
    const a = self[table] || {}; const b = baseline[table] || {}
    const ka = Object.keys(a); const kb = Object.keys(b)
    if (ka.length !== kb.length) return true
    for (const k of ka) if (!(k in b) || (table === 'filters' && a[k] !== b[k])) return true
  }
  return false
}
const oParse = P.parse
P.parse = function (html, ...a) {
  const t = oParse.call(this, html, ...a)
  if (t && typeof t === 'object') sources.set(t, html)
  return t
}
const oParseSync = P.parseFileSync
void oParseSync

for (const [name, sync, hasSource] of [
  ['parseAndRender', false, true], ['parseAndRenderSync', true, true],
  ['render', false, false], ['renderSync', true, false],
  ['renderFile', false, 'file'], ['renderFileSync', true, 'file']
]) {
  const orig = P[name]
  if (!orig) continue
  P[name] = function (first, scope, ...rest) {
    const self = this
    const rd = reads(self)
    for (const k of Object.keys(rd)) delete rd[k]
    const src = hasSource === true ? first : hasSource === 'file' ? undefined : sources.get(first)
    const done = (res) => {
      const loaded = hasSource === 'file' ? Object.assign({ [first]: undefined }, rd) : rd
      if (hasSource === 'file') { const key = Object.keys(rd).find(k => k === first || k.endsWith('/' + first) || k.includes(first)); const f = key !== undefined ? rd[key] : (self.options.templates || {})[first]; if (f === undefined) return drop('file-not-captured', where()); record(self, name, f, scope, Object.assign({}, rd, { [first]: f }), res) } else record(self, name, src, scope, loaded, res)
    }
    let out
    try { out = orig.call(self, first, scope, ...rest) } catch (e) { done(errOf(e)); throw e }
    if (sync) { done({ output: typeof out === 'string' ? out : String(out) }); return out }
    return Promise.resolve(out).then(v => { done({ output: typeof v === 'string' ? v : String(v) }); return v }, e => { done(errOf(e)); throw e })
  }
}
