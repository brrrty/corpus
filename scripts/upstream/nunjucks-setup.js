'use strict'
// mocha --require entry for nunjucks: records Template#render calls (every
// Environment#render / renderString goes through it) and root hooks for titles.
const { plain, clone, emit, drop, errOf } = require('./common.js')
const root = process.env.UPSTREAM_ROOT
let current = { file: null, test: null }
exports.mochaHooks = {
  beforeEach () { current = { file: this.currentTest.file ? this.currentTest.file.replace(root + '/', '') : null, test: this.currentTest.fullTitle() } }
}

function patch (envMod, tplMod) {
  const Environment = envMod.Environment
  const Template = tplMod.Template
  if (!Environment || !Template || Template.prototype.__rec) return false
  Template.prototype.__rec = true
  for (const m of ['addFilter', 'addGlobal', 'addExtension', 'addTest']) {
    const o = Environment.prototype[m]
    Environment.prototype[m] = function (...a) { if (this.__ready) this.__custom = true; return o.apply(this, a) }
  }
  const oInit = Environment.prototype.init
  Environment.prototype.init = function (...a) {
    const r = oInit.apply(this, a)
    this.__ready = true
    // Capture templates loaders hand out, name -> source.
    this.__loaded = {}
    for (const l of this.loaders || []) {
      if (typeof l.getSource !== 'function' || l.__wrapped) continue
      l.__wrapped = true
      const gs = l.getSource
      const self = this
      l.getSource = function (name, cb) {
        if (typeof cb === 'function') return gs.call(this, name, (e, s) => { if (s && typeof s.src === 'string') self.__loaded[name] = s.src; return cb(e, s) })
        const s = gs.call(this, name)
        if (s && typeof s.src === 'string') self.__loaded[name] = s.src
        return s
      }
    }
    return r
  }
  const oRender = Template.prototype.render
  Template.prototype.render = function (ctx, parentFrame, cb) {
    const self = this
    const w = Object.assign({}, current)
    const env = self.env
    const finish = (res) => {
      if (env.__custom) return drop('custom-registration', w)
      if (typeof self.tmplStr !== 'string') return drop('no-source', w)
      const opts = Object.assign({}, env.opts)
      let r = plain(ctx) || plain(opts)
      if (r) return drop(r, w)
      const loaded = Object.assign({}, env.__loaded)
      if (self.path && loaded[self.path] === self.tmplStr) delete loaded[self.path]
      emit({ kept: { kind: 'render', source: self.tmplStr, context: clone(ctx || {}), options: clone(opts), templates: clone(loaded), ...res }, where: w })
    }
    if (typeof parentFrame === 'function') { cb = parentFrame; parentFrame = null }
    if (typeof cb === 'function') {
      return oRender.call(self, ctx, parentFrame, function (err, out) { finish(err ? errOf(err) : { output: out }); return cb.apply(this, arguments) })
    }
    try { const out = oRender.call(self, ctx, parentFrame); finish({ output: out }); return out } catch (e) { finish(errOf(e)); throw e }
  }
  return true
}

let ok = false
for (const base of [root + '/nunjucks/src', root + '/src']) {
  try { ok = patch(require(base + '/environment'), require(base + '/environment')) || ok } catch (e) { /* try next */ }
}
if (!ok) throw new Error('nunjucks-setup: could not find Environment/Template under ' + root)
