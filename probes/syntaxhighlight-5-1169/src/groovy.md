```groovy
#!/usr/bin/env groovy
pipeline {
  agent { docker { image 'node:20' } }
  environment { V = "${env.X ?: 'a'}" }
  stages { stage("B $n") { steps { sh """
    echo ${params.A} \$HOME
  """ } } }
}
def re = ~/a\/b$/; def p = x =~ /foo${bar}baz/
def dollar = $/a $name $$ /$
def m = [a: 1, 'b': 2.5G]; m*.a?.b <=> c ==~ d
assert 1..<5 as List; @CompileStatic class A extends B implements C { }
def q = '''multi
'line' '''
int z = 10 / 2 / 3
```
