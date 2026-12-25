11ty 3.0.0 on Node 23 or later reads a CommonJS data file as
`{ default, "module.exports" }` instead of what it exports, so loops over an
array from one write nothing, with no error (brrrty/brrrty#1059).

Run with `-f probe=cjs-data -f version=3.0.0 -f node=22` (items), `node=24`
(empty), and `-f version=3.1.8 -f node=24` (items).
