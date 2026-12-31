---
a: &a {k: &k {v: 1}}
b: *a
d: *k
---
in
---
out [{{ b.k }}]
