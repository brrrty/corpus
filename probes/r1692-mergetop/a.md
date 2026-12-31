---
base: &b {m: {k: 1}}
x:
  <<: *b
  y: 3
---
in
---
out [{{ x.ex }}] {{ [base,x] | dump | safe }}
