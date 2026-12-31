---
a: &a [&i {k: 1}, *i]
b: *a
d: *i
---
in
---
out [{{ d.ex }}] {{ [a,b,d] | dump | safe }}
