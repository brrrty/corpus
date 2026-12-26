```kotlin
package a.b
/* block /* nested */ */
@file:JvmName("X")
sealed interface Shape<out T : Any>
inline fun <reified T> List<T?>.pick(crossinline f: (T) -> Unit = {}): Int? = this?.size ?: 0x1F_FFuL.toInt()
val c = '\u0041'; val d = '"'
val s = "a ${if (x > 1) "in ${y}" else "z"} \$no $name"
loop@ for (i in 0..10 step 2) { if (i !in a) continue@loop; `odd name`() }
val m = """
  <b>${ map["k"] } $it</b> "quoted"
""".trimIndent()
when (x) { is Foo -> 1.5e-3f; else -> null!! }
```

```diff-kotlin
-val a = 1
+val a = "x $b"
 fun c() {}
```

```kts/1,3
tasks.register<Copy>("x") {
  from("a")
  into("$buildDir/<z>")
}
```
