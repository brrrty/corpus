---
pagination:
  data: l
  size: 1
l: [1, 2]
permalink: "a{{ pagination.pageNumber }}/"
---
```markdown
---
a: 1
b: true
---

# Hi
```

{% if pagination.pageNumber == 0 %}
```yaml
a: 1
```
{% endif %}

```markdown
---
a: 1
b: true
---

# Hi
```
