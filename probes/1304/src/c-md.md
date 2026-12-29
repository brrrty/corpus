---
pagination:
  data: list
  size: 1
  alias: it
title: own
eleventyComputed:
  title: T {{ it }}
permalink: /md/
---
[{{ collections.all.size }}{{ title | ctx }}]
