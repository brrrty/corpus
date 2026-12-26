```pug
//- hidden
  still hidden
// shown
doctype html
include ./a.pug
extends layout
html(lang="en")
  head
    title= t
    style.
      a { b: c }
    script(type='text/javascript').
      if (a < 1) { b("x") }
  body
    block content
    mixin card(a, ...b)
      .card&attributes(attributes): a(href=`/x/${a}` class={on: true} disabled) Go #{name} !{raw} #[b x]
    +card('q', 1)(id="z")
    if user && a > 2
      p.x#y Hi, #{user.name}
    else if b
      p
        | piped & <b>text</b>
    unless c
    case n
      when 1: p one
      default
        p= n + 1
    - var x = 1;
    -
      var y = [1, 2]
    each v, i in list
      li!= v
    while n < 4
      li= n++
    p.
      plain text
      more
    <div>raw</div>
    :coffee
      a = -> 1
    :unknown
      x y
```
