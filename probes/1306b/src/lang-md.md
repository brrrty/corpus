---
pagination:
  data: list
  size: 1
  alias: it
layout: l.njk
title: own
eleventyComputed:
  title: "T {{ it }}"
  ltitle: L
permalink: /lang-md/{{ it }}/
---
[{{ title }}][{{ ltitle }}]
