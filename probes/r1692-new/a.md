---
a: &a {}
b: *a
---
in
---
out [{{ b.new.ex }}] {{ [a,b] | dump | safe }}
