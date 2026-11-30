'use strict'
// Shared by the LiquidJS and Nunjucks recording shims. Runs inside the
// upstream suites on Actions only. Appends one JSON line per render call to
// $RECORD_DIR/<pid>.jsonl: {kept: {...}} or {dropped: reason}.
const fs = require('fs')
const path = require('path')

function plain (v, seen = new Set(), depth = 0) {
  // Returns a reason string when v does not cross as plain JSON, else null.
  if (depth > 40) return 'too-deep'
  const t = typeof v
  if (v === null || t === 'string' || t === 'boolean') return null
  if (t === 'number') return Number.isFinite(v) ? null : 'non-finite-number'
  if (t === 'undefined') return null
  if (t === 'function') return 'function'
  if (t !== 'object') return t // symbol, bigint
  if (seen.has(v)) return 'cycle'
  if (typeof v.then === 'function') return 'promise'
  const proto = Object.getPrototypeOf(v)
  if (Array.isArray(v)) {
    seen.add(v)
    for (const x of v) { const r = plain(x, seen, depth + 1); if (r) return r }
    seen.delete(v)
    return null
  }
  if (proto !== Object.prototype && proto !== null) return 'class-instance'
  seen.add(v)
  for (const k of Object.keys(v)) { const r = plain(v[k], seen, depth + 1); if (r) return r }
  if (Object.getOwnPropertySymbols(v).length) return 'symbol-key'
  seen.delete(v)
  return null
}

function clone (v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)) }

const dir = process.env.RECORD_DIR
const file = dir && path.join(dir, `${process.pid}.jsonl`)
function emit (o) { if (file) fs.appendFileSync(file, JSON.stringify(o) + '\n') }
function drop (reason, where) { emit({ dropped: reason, where }) }

function result (fn) {
  // fn() -> value | throws. Returns {output} or {error:{name,message}}.
  try { return { output: fn() } } catch (e) {
    return { error: { name: String(e && e.name), message: String(e && e.message) } }
  }
}
function errOf (e) { return { error: { name: String(e && e.name), message: String(e && e.message) } } }

module.exports = { plain, clone, emit, drop, result, errOf }
