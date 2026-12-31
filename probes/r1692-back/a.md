---
meta: &m
  k: 1
nested: *m
---
in
---
out [{{ meta.ex }}] {{ [meta,nested] | dump | safe }}
