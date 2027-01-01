---
title: One
date: 2024-01-01
star: true
---
{% for x in collections.reads.want %}{{ x.name }}{% endfor %}{% for p in collections.pages %}{{ p.url }}{% endfor %}
