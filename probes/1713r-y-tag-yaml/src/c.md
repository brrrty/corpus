{% capture c %}
```markdown
---
a: 1
b: true
---

# Hi
```
{% endcapture %}{{ c | md }}
