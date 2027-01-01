{% css %}a{}
b{}{% endcss %}{% css "two" %}c{}{% endcss %}

<style>{% getBundle "css" %}</style>

- item {% getBundle "css" %}
- `code {% getBundle "css" %}`

```
fence {% getBundle "css" %}
```

    indented {% getBundle "css", "two" %}

{% getBundle "css" %}

* * *

| a | b |
|---|---|
| {% getBundle "css" %} | x |

*em {% getBundle "css" %} em* and **{% getBundle "css" %}**

See <a href="{% getBundleFileUrl "css" %}" title="{% getBundle "css", "two" %}">f</a> {% getBundleFileUrl "css" %}

[t](/x "{% getBundle "css", "two" %}") ![alt {% getBundle "css" %}](/i.png)
