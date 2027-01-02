---
permalink: /feed.html
eleventyExcludeFromCollections: true
---
{% for p in collections.all %}{{ p.url }}={{ p | excerpt }} {% endfor %}
