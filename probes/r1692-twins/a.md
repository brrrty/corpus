---
a: {}
b: {}
c: []
d: []
---
in
---
out [{{ b.ex }}] {{ [a,b,c,d] | dump | safe }}
