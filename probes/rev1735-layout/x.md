---
permalink: /x.html
layout: l.njk
---
{% for p in collections.pages %}{{ p.url }}{% endfor %}
