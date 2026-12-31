---
a: &a []
b: *a
---
in
---
out [{{ b[0] }}] {{ [a,b] | dump | safe }}
