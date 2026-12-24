---
title: A
date: 2024-01-01
layout: l.njk
eleventyComputed:
  c: "{{ nextPost.data.title }}x"
---
A next={{ nextPost.data.title }} c={{ c }} nav={{ nav.next.url }} {% for s in siblings %}{{ s.data.title }}{% endfor %}
