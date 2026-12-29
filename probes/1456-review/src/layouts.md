---
pagination: { data: list, size: 1, alias: it }
layout: inner.11ty.js
eleventyComputed:
  title: T {{ it }}
  frominner: C {{ title }}
  fromouter: o
permalink: /layouts/{{ it }}/
---
x
