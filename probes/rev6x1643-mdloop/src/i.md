---
eleventyExcludeFromCollections: true
date: 2020-02-01
---
{% for p in collections.post %}[{{ p.data.b | safe }}]{% endfor %}
